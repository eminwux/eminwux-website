import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { research } from '../src/data/research.js';
import { referenceById } from '../src/data/references.js';
import { SOCIAL } from '../src/data/site.js';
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
