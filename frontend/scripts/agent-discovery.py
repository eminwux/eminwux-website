#!/usr/bin/env python3
"""Generate agent documents from the same static HTML that is published.

Only the English canonical pages listed below are included. Add a page here
when it contributes distinct public content; translations and navigation are
intentionally excluded. No source tree or build assets are crawled.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin
import re

SITE = 'https://eminwux.com/'
DIST = Path(__file__).resolve().parent.parent / 'dist'
GROUPS = {
    'Background and education': [
        ('About Emiliano Spinella', 'about/', 'Professional background, education, research and distinctions.'),
    ],
    'Projects and publications by Emiliano': [
        ('Open-source projects', 'projects/', 'Kukeon, sbsh and other projects.'),
        ('Research: KWIF', 'research/kwif/', 'Kubernetes workload identity federation thesis and university record.'),
        ('Research: ESON', 'research/eson/', 'Event Streaming Open Network thesis and related Internet-Draft.'),
        ('Redes GNU/Linux', 'books/redes-gnu-linux/', 'Book details and publisher reference.'),
        ('Articles', 'blog/', 'Articles and their original sources.'),
        ('Documentaries', 'youtube/', 'Videos about computing history.'),
        ('Speaking', 'speaking/', 'Talks and appearances.'),
    ],
    'Independent references and contact': [
        ('References', 'references/', 'Independent citations, interviews and other references alongside publications and contributions.'),
        ('Contact and profiles', 'contact/', 'Public contact details and social profiles.'),
    ],
}
# Articles are included individually, not the index, so their prose and source
# citations remain available without duplicating the index's excerpts.
FULL = ['about/', 'projects/', 'research/kwif/', 'research/eson/',
        'books/redes-gnu-linux/', 'references/', 'speaking/', 'contact/']


def page_file(path):
    return DIST / path / 'index.html'


class Content(HTMLParser):
    """Render the main content as readable Markdown, retaining destinations."""
    def __init__(self, url):
        super().__init__(convert_charrefs=True)
        self.url, self.out, self.depth, self.skip = url, [], 0, 0
        self.links, self.pre, self.code = [], False, False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if not self.depth:
            if tag == 'main': self.depth = 1
            return
        if tag in ('area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'):
            if tag == 'br' and not self.skip: self.out.append('\n')
            return
        self.depth += 1
        if self.skip:
            self.skip += 1
            return
        if (tag in ('nav', 'script', 'style', 'svg', 'button', 'form')
                or attrs.get('aria-hidden') == 'true'
                or attrs.get('data-testid') == 'about-back'
                or 'shell-command' in attrs.get('class', '').split()):
            self.skip = 1
            return
        if tag in ('h1', 'h2', 'h3', 'h4'):
            self.out.append('\n\n' + '#' * min(int(tag[1]) + 1, 6) + ' ')
        elif tag in ('p', 'section', 'article', 'div', 'ul', 'ol', 'blockquote'):
            self.out.append('\n\n')
        elif tag == 'li': self.out.append('\n- ')
        elif tag == 'br': self.out.append('\n')
        elif tag == 'pre':
            self.pre = True
            self.out.append('\n\n\x00PRE\x00')
        elif tag == 'code' and not self.pre:
            self.code = True
            self.out.append('`')
        elif tag == 'a':
            href = attrs.get('href', '')
            self.links.append(bool(href))
            if href:
                self.out.append('[')
                self.links.append(urljoin(self.url, href).replace(')', '%29'))

    def handle_endtag(self, tag):
        if not self.depth: return
        if self.skip:
            self.skip -= 1
        else:
            if tag == 'a' and self.links:
                target = self.links.pop()
                if target is not False:
                    self.links.pop()
                    self.out.append('](' + target + ')')
            elif tag == 'pre':
                self.out.append('\x00ENDPRE\x00\n\n')
                self.pre = False
            elif tag == 'code' and self.code:
                self.out.append('`')
                self.code = False
            elif tag in ('h1', 'h2', 'h3', 'h4', 'p', 'li'): self.out.append('\n')
            elif tag == 'span' and not self.pre and not self.code: self.out.append(' ')
        self.depth -= 1

    def handle_data(self, data):
        if self.depth and not self.skip:
            self.out.append(data if self.pre else re.sub(r'\s+', ' ', data))

    def markdown(self):
        text = ''.join(self.out)
        def fence(match):
            code = match.group(1).strip('\n')
            longest = max((len(m.group()) for m in re.finditer(r'`+', code)), default=0)
            marker = '`' * max(3, longest + 1)
            return marker + '\n' + code + '\n' + marker
        text = re.sub('\x00PRE\x00(.*?)\x00ENDPRE\x00', fence, text, flags=re.S)
        return re.sub(r'\n[ \t]*\n(?:[ \t]*\n)+', '\n\n', text).strip()


def main():
    intro = ('# Emiliano Spinella (eminwux)\n\n'
             '> Emiliano Spinella is a computer engineer, author and open-source developer. '
             'He builds Linux infrastructure tools and creates documentaries about computing history.\n\n'
             'This personal website is a primary source about Emiliano and his work. '
             'The references page identifies independent sources alongside his own publications and contributions.\n')
    index = [intro]
    for group, pages in GROUPS.items():
        index.append('\n## ' + group + '\n')
        for title, path, description in pages:
            if not page_file(path).is_file(): raise FileNotFoundError(page_file(path))
            index.append(f'- [{title}]({urljoin(SITE, path)}): {description}\n')
    index.append(f'\n## Optional\n\n- [Expanded website content]({SITE}llms-full.txt)\n')
    (DIST / 'llms.txt').write_text(''.join(index), encoding='utf-8')

    # Discover published English article routes from their built canonical pages.
    blog = DIST / 'blog'
    articles = sorted(p.parent.relative_to(DIST).as_posix() + '/' for p in blog.glob('*/index.html')
                      if '<html lang="en"' in p.read_text(encoding='utf-8'))
    full = [intro]
    for path in FULL + articles:
        url = urljoin(SITE, path)
        parser = Content(url)
        parser.feed(page_file(path).read_text(encoding='utf-8'))
        content = parser.markdown()
        if not content: raise ValueError(f'No main content in {path}')
        full.append(f'\n---\n\nSource: {url}\n\n{content}\n')
    (DIST / 'llms-full.txt').write_text(''.join(full), encoding='utf-8')


if __name__ == '__main__': main()
