import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/url';

export async function GET(context: APIContext) {
  const investigations = (await getCollection('investigations')).sort((a, b) =>
    b.data.publishedDate.localeCompare(a.data.publishedDate)
  );

  return rss({
    title: 'THE GREEDY PM — Independent Investigative Archive',
    description:
      'Investigative dossiers documenting political controversies, institutional accountability, and public records.',
    site: context.site ?? 'https://thegreedypm.org',
    items: investigations.map((inv) => ({
      title: inv.data.title,
      pubDate: new Date(inv.data.publishedDate),
      description: inv.data.subtitle,
      link: withBase(`/investigations/${inv.slug}/`),
      categories: [inv.data.category],
    })),
    customData: `<language>en-in</language>`,
  });
}
