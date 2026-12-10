import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getAllArticles } from '../lib/articles';

export async function GET(context: APIContext) {
  const articles = await getAllArticles();
  return rss({
    title: `${SITE.name} ${SITE.englishName} — 梯子推荐与网络技术专题`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((art) => ({
      title: art.data.title,
      description: art.data.description,
      pubDate: new Date(art.data.updatedAt),
      link: art.data.url,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
