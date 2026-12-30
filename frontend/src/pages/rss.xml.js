import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { PROFILE } from '../data/site.js';

export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const sorted = posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: 'eminwux.com — blog',
    description:
      'Writings on Linux, Unix, containers, terminals and the history of the systems we use every day, by Emiliano Spinella.',
    site: context.site,
    xmlns: { dc: 'http://purl.org/dc/elements/1.1/' },
    items: sorted.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.slug}/`,
      categories: post.data.tags,
      customData: `<dc:language>${post.data.lang}</dc:language><dc:creator>${PROFILE.name}</dc:creator>`,
    })),
    customData: `<language>en</language>`,
  });
}
