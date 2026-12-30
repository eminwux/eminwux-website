import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { research } from '../src/data/research.js';
import { referenceById, references } from '../src/data/references.js';
import { PROJECTS, SOCIAL } from '../src/data/site.js';
import { speaking } from '../src/data/speaking.js';
import { personRef } from '../src/utils/structuredData.js';

const site = 'https://eminwux.com';
const output = (file) => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8');
const page = (path) => output(`${path.slice(1)}index.html`);
const schema = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];

for (const prefix of ['', '/es']) {
  const language = prefix ? 'Spanish' : 'English';

  test(`${language} publication, education and timeline links`, () => {
    const home = page(`${prefix}/`).split('id="publications"')[1].split('</section>')[0];
    const references = page(`${prefix}/references/`);
    const about = page(`${prefix}/about/`);

    for (const work of research) {
      const href = `href="${prefix}${work.path}"`;
      assert.ok(home.includes(href));
      assert.ok(references.includes(href));
      assert.ok(references.includes(`href="${work.url}"`));
      for (const section of ['research', 'timeline', 'education']) {
        const content = about.split(`id="${section}"`)[1].split('</section>')[0];
        assert.ok(content.includes(href), `Missing ${work.acronym} link in ${section}`);
        if (section === 'education' && work.degree.award) {
          assert.ok(content.includes(work.degree.award[prefix ? 'es' : 'en']));
        }
      }
    }

    for (const html of [home, references, page(`${prefix}/research/eson/`)]) {
      assert.ok(html.includes(`href="${referenceById.eson.url}"`));
    }
  });

  test(`${language} thesis canonicals, citation metadata, structured data and sitemap`, () => {
    const sitemap = output('sitemap-0.xml');
    const titles = new Set();
    const descriptions = new Set();

    for (const work of research) {
      const path = `${prefix}${work.path}`;
      const html = page(path);
      const canonical = `${site}${path}`;
      titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
      descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
      assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`));
      assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`));
      assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
      assert.ok(html.includes(`hreflang="en" href="${site}${work.path}"`));
      assert.ok(html.includes(`hreflang="es" href="${site}/es${work.path}"`));
      assert.ok(html.includes(`name="citation_publication_date" content="${work.date}"`));
      assert.ok(html.includes(`name="citation_pdf_url" content="${work.pdfUrl}"`));
      assert.ok(html.includes(`href="${work.pdfUrl}"`));
      assert.ok(html.includes(`href="${work.url}"`));

      const graph = schema(html);
      const thesis = graph.find((node) => node['@type'] === 'Thesis');
      assert.equal(thesis.name, work.title);
      assert.equal(thesis.datePublished, work.date);
      assert.equal(thesis.inLanguage, work.language);
      assert.equal(thesis.inSupportOf, work.degree.title.es);
      assert.equal(thesis.award, 'Matrícula de Honor');
      assert.match(html, /<span lang="es">Matrícula de Honor<\/span>/);
      const person = graph.find((node) => node['@type'] === 'Person');
      assert.match(person.award, /Premio Extraordinario.*2024–2025/);
      assert.doesNotMatch(person.award, /Matrícula de Honor/);
      assert.equal(thesis.sourceOrganization.name, work.organization);
      assert.deepEqual(thesis.author, personRef);
      assert.deepEqual(thesis.sameAs, [work.url, work.recordUrl]);
      assert.ok(graph.some((node) => node['@type'] === 'Person' && node['@id'] === personRef['@id']));
    }

    assert.equal(titles.size, research.length);
    assert.equal(descriptions.size, research.length);
  });

  test(`${language} Instagram destinations, consent event markers and Person JSON-LD`, () => {
    const html = page(`${prefix}/contact/`);
    const instagramLinks = (html.match(/<a [^>]+>/g) ?? []).filter((link) => link.includes(`href="${SOCIAL.instagram}"`));
    assert.equal(instagramLinks.length, 3);
    assert.ok(instagramLinks.some((link) => link.includes('data-testid="social-instagram-row"')));
    assert.ok(instagramLinks.some((link) => link.includes('data-testid="social-instagram"')));
    assert.ok(instagramLinks.every((link) => link.includes('data-analytics="contact_click"')));
    const graph = schema(html);
    assert.ok(graph.find((node) => node['@type'] === 'Person').sameAs.includes(SOCIAL.instagram));
    assert.match(graph.find((node) => node['@type'] === 'ContactPage').description, /Instagram/);
  });
}


const fragments = new URL('../dist/_pagefind/fragment/', import.meta.url);
const indexed = readdirSync(fragments).map(file =>
  JSON.parse(gunzipSync(readFileSync(new URL(file, fragments))).toString().replace(/^pagefind_dcd/, ''))
);

for (const prefix of ['', '/es']) {
  const path = prefix + '/talks/';
  test(`${path} includes six distinct guest appearances and both podcast links`, () => {
    const html = page(path);
    const ids = ['fcS99wMWYeY', '-MnYnrGe1aE', 'kKdmsgGixTI', 'vkRlEnSsk-Q', 'puYv_SIQogc'];
    const articles = [...html.matchAll(/<article .*?<\/article>/gs)].map(match => match[0]);
    assert.equal(articles.length, 6);
    assert.equal(new Set(articles.map(row => row.match(/id="([^"]+)"/)[1])).size, 6);
    assert.match(articles[0], /Unix con Emiliano Spinella/);
    assert.doesNotMatch(articles[0], /youtube|ytimg|<img|<iframe|data-video-id/i);
    assert.doesNotMatch(html, /<iframe/);
    const list = schema(html).find(node => node['@type'] === 'ItemList').itemListElement;
    assert.equal(list.length, 6);
    assert.equal(list[0].item['@type'], 'AudioObject');
    for (const [index, id] of ids.entries()) {
      const url = 'https://www.youtube.com/watch?v=' + id;
      assert.ok(articles[index + 1].includes('href="' + url + '"'));
      assert.ok(articles[index + 1].includes('/vi/' + id + '/'));
      const video = list[index + 1].item;
      assert.equal(video['@type'], 'VideoObject');
      assert.equal(video.url, url);
      assert.deepEqual(video.contributor, personRef);
      assert.ok(video.publisher.name);
      assert.equal(video.uploadDate, undefined);
    }
    const refs = page(prefix + '/references/');
    for (const [index, id] of ['codeadores', 'discovering-tech-stories'].entries()) {
      assert.equal(refs.split('id="' + id + '"').length, 2);
      const url = referenceById[id].url;
      assert.ok(refs.includes(url));
      assert.ok(articles[index].includes(url));
    }
    assert.ok(html.includes(prefix ? 'Charlas y entrevistas' : 'Talks &amp; Interviews'));
    assert.ok(output('sitemap-0.xml').includes(site + path));
    assert.ok(indexed.some(entry => entry.url === path && entry.content.includes('Telefé Rosario')));
    assert.equal(page(prefix + '/').split('data-analytics="appearance_click"').length, 4);
  });
}

for (const lang of ['en', 'es']) {
  const prefix = lang === 'es' ? '/es' : '';

  test(`${lang}: secondary projects, repository actions and reciprocal research links`, () => {
    const html = page(`${prefix}/projects/`);
    const [flagship, secondary] = html.split('id="other-projects"');
    assert.ok(secondary.includes(lang === 'es' ? 'Otros proyectos de código abierto' : 'Other open-source projects'));
    assert.ok(flagship.includes('id="kukeon"') && flagship.includes('id="sbsh"'));
    const home = page(`${prefix}/`);
    const software = schema(html).filter((node) => node['@type'] === 'SoftwareSourceCode');
    for (const project of PROJECTS.filter(({ secondary }) => secondary)) {
      const card = secondary.split(`id="${project.id}"`)[1]?.split('</article>')[0];
      assert.ok(card.includes(`>${project.name}</h3>`));
      assert.ok(card.includes(project[lang].description));
      assert.ok(project.stack.every((technology) => card.includes(`>${technology}</li>`)));
      const actions = (card.match(/<a [^>]+>/g) ?? []).filter((link) => link.includes(`href="${project.repo}"`));
      assert.equal(actions.length, 2);
      assert.ok(actions.some((link) => link.includes('data-analytics="project_website_click"')));
      assert.ok(actions.some((link) => link.includes('data-analytics="github_star_click"')));
      assert.ok(actions.every((link) => link.includes(`data-project-name="${project.name}"`)));
      assert.ok(!home.includes(`id="${project.id}"`));
      assert.equal(software.find(({ name }) => name === project.name).codeRepository, project.repo);
    }
    const federid = PROJECTS.find(({ id }) => id === 'federid');
    assert.ok(secondary.includes(`href="${federid.helmCharts}"`));
    assert.ok(secondary.includes(`href="${prefix}/research/kwif/"`));
    assert.ok(page(`${prefix}/research/kwif/`).includes(`href="${prefix}/projects/#federid"`));
  });

  test(`${lang}: educational guide editions and public speaking reference are grouped and tracked`, () => {
    const html = page(`${prefix}/references/`);
    const guide = referenceById['mexico-recursos-digitales'];
    const forum = referenceById['deperu-level-3-forum'];
    assert.equal(new Set(references.map(({ id }) => id)).size, references.length);
    for (const reference of [guide, forum]) {
      const category = html.split(`aria-labelledby="${reference.category}"`)[1].split('</section>')[0];
      assert.equal(category.split(`id="${reference.id}"`).length, 2);
      assert.ok(category.includes(reference.description[lang]));
    }
    const documentary = page('/video/Rch039H0SL4/');
    for (const source of guide.links) {
      for (const output of [html, documentary]) {
        assert.equal(output.split(`href="${source.url}"`).length, 2);
        assert.match(output.split(`href="${source.url}"`)[1].split('</a>')[0], /data-analytics="external_reference_click"/);
      }
    }
    assert.ok(html.includes(`href="${forum.url}"`));
    assert.match(html, /<time datetime="2012-06"/i);
  });

  test(`${lang}: speaking SEO, contextual links, appearances and analytics`, () => {
    const path = `${prefix}${speaking.path}`;
    const html = page(path);
    const copy = speaking[lang];
    const escapedTitle = copy.title.replace('&', '&amp;');
    assert.ok(html.includes(`<title>${escapedTitle} | eminwux</title>`));
    assert.ok(html.includes(`<meta name="description" content="${copy.description}"`));
    assert.ok(html.replace('&#38;', '&amp;').includes(`property="og:title" content="${escapedTitle} | eminwux"`));
    assert.ok(html.includes(`property="og:description" content="${copy.description}"`));
    assert.ok(html.includes(`property="og:url" content="${site}${path}"`));
    assert.ok(html.includes(`rel="canonical" href="${site}${path}"`));
    assert.ok(html.includes(`hreflang="en" href="${site}/speaking/"`));
    assert.ok(html.includes(`hreflang="es" href="${site}/es/speaking/"`));
    assert.ok(html.includes(`hreflang="x-default" href="${site}/speaking/"`));
    assert.ok(output('sitemap-0.xml').includes(`<loc>${site}${path}</loc>`));
    assert.ok(indexed.some((entry) => entry.url === path && entry.content.includes(copy.topics[0])));

    const graph = schema(html);
    assert.deepEqual(graph.find((node) => node['@type'] === 'WebPage').about, personRef);
    assert.equal(graph.filter((node) => node['@type'] === 'Person' && node['@id'] === personRef['@id']).length, 1);
    for (const version of ['short', 'extended']) {
      assert.ok(copy[version].paragraphs.every((paragraph) => html.includes(paragraph)));
      assert.match(html, new RegExp(`data-copy-bio="bio-${version}"[^>]+data-analytics="speaker_bio_copy"[^>]+data-destination="#bio-${version}"`));
    }
    for (const event of ['speaking_inquiry_click', 'collaboration_contact_click']) {
      assert.match(html, new RegExp(`href="${SOCIAL.email}\\?subject=[^"]+"[^>]+data-analytics="${event}"`));
    }
    const archive = page(`${prefix}/talks/`);
    for (const id of ['telefe', 'cloud-services', 'valencia-codes', 'codeadores']) {
      assert.ok(html.includes(`href="${prefix}/talks/#${id}"`));
      assert.ok(archive.includes(`id="${id}"`));
    }
    assert.match(html, /data-analytics="appearance_click"[^>]+data-source-section="speaking"/);
    assert.match(html, /data-analytics="view_all_talks_click"/);
    assert.ok(html.includes(`href="${prefix}/talks/"`));
    for (const route of ['/', '/about/', '/talks/', '/contact/']) {
      assert.ok(page(`${prefix}${route}`).includes(`href="${path}"`));
    }
  });

  test(`${lang}: UOC and Infobae publications link to the articles and their related sources`, () => {
    const html = page(`${prefix}/references/`);
    const publications = html.split('aria-labelledby="publications"')[1].split('</section>')[0];
    const home = page(`${prefix}/`).split('id="publications"')[1].split('</section>')[0];
    const uoc = referenceById['uoc-eson-article'];
    const infobae = referenceById['infobae-cloud-computing'];
    for (const reference of [uoc, infobae]) {
      const marker = `id="${reference.id}"`;
      assert.equal(publications.split(marker).length, 2);
      const entry = publications.split(marker)[1].split('</h3>')[0];
      assert.ok(entry.includes(`href="${reference.url}"`));
      assert.ok(entry.includes('data-analytics="external_reference_click"'));
      assert.ok(publications.includes(reference.description[lang]));
      assert.ok(home.includes(`href="${reference.url}"`));
    }
    const [archive] = infobae.links;
    const archiveLink = publications.split(`href="${archive.url}"`)[1].split('</a>')[0];
    assert.ok(archiveLink.includes(archive.label[lang]));
    assert.ok(archiveLink.includes('data-analytics="external_reference_click"'));
    assert.ok(page(`${prefix}/research/eson/`).includes(`href="${uoc.url}"`));
  });
}

test('agent discovery files, canonical metadata, sitemap and crawler access', () => {
  const index = output('llms.txt');
  const full = output('llms-full.txt');
  assert.match(index, /Emiliano Spinella.*computer engineer, author and open-source developer/);
  assert.match(index, /primary source/);
  assert.match(index, /independent sources/);
  for (const path of ['about/', 'projects/', 'research/kwif/', 'research/eson/', 'references/', 'contact/']) {
    assert.ok(index.includes(`${site}/${path}`));
    assert.ok(full.includes(`Source: ${site}/${path}`));
  }
  for (const match of index.matchAll(/\]\((https:\/\/eminwux\.com\/[^)]+)\)/g)) {
    const path = new URL(match[1]).pathname.slice(1);
    assert.ok(output(path.endsWith('/') ? `${path}index.html` : path), match[1]);
  }
  assert.match(full, /Premio Extraordinario for overall performance in the master’s degree/);
  assert.match(full, /Matrícula de Honor\s+\(highest academic distinction for the thesis\)/);
  assert.match(full, /Source: https:\/\/eminwux\.com\/blog\/chroot-false-root\//);
  assert.match(full, /```/);
  const robots = output('robots.txt');
  assert.match(robots, /User-agent: \*\s+Allow: \//i);
  assert.doesNotMatch(robots, /Disallow:\s*\//i);
  assert.match(robots, /Sitemap: https:\/\/eminwux\.com\/sitemap-index\.xml/);
  assert.match(output('sitemap-index.xml'), /https:\/\/eminwux\.com\/sitemap-0\.xml/);
  const sitemap = output('sitemap-0.xml');
  for (const path of ['/', '/about/', '/projects/', '/references/', '/research/kwif/']) {
    const html = page(path);
    assert.ok(sitemap.includes(`<loc>${site}${path}</loc>`));
    assert.ok(html.includes(`<link rel="canonical" href="${site}${path}"`));
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    const graph = schema(html);
    assert.ok(graph.some(node => node['@type'] === 'Person' && node.name === 'Emiliano Spinella'));
    assert.ok(graph.some(node => node['@type'] === 'WebSite' && node.url === `${site}/`));
    assert.match(html, /<main\b/);
  }
});
