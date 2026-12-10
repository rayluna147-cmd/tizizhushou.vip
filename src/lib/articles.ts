import { getCollection, type CollectionEntry } from 'astro:content';

export type ArticleEntry = CollectionEntry<'articles'>;

export const CATEGORY_HUB_MAP: Record<string, { label: string; href: string }> = {
  recommend: { label: '梯子推荐与选购', href: '/tizi-tuijian-2026/' },
  'brand-review': { label: '品牌测评', href: '/brands/' },
  route: { label: '线路类型专题', href: '/routes/' },
  ip: { label: 'IP 类型专题', href: '/ip/' },
  protocol: { label: '协议技术专题', href: '/protocol/' },
  client: { label: '客户端专题', href: '/clients/' },
  device: { label: '设备使用指南', href: '/devices/' },
  tutorial: { label: '使用教程与排错', href: '/tutorials/' },
};

export async function getAllArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles');
  return entries.sort((a, b) => a.data.url.localeCompare(b.data.url));
}

export async function getArticlesByCategory(category: string): Promise<ArticleEntry[]> {
  const all = await getAllArticles();
  return all.filter((a) => a.data.category === category);
}

export function normalizeUrlToSlug(url: string): string {
  return url.replace(/^\/+|\/+$/g, '');
}
