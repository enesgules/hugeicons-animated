import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/lib/blog';
import { PUBLIC_ICONS } from '@/lib/icon-approval';
import { LANDING_PAGES } from '@/lib/landings';
import { SITE_UPDATED, SITE_URL } from '@/lib/site';

const updated = new Date(SITE_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: updated, priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: updated, priority: 0.8 },
    ...LANDING_PAGES.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: updated,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      priority: 0.7,
    })),
    ...PUBLIC_ICONS.map(({ name }) => ({
      url: `${SITE_URL}/icons/${name}`,
      lastModified: updated,
      priority: 0.6,
    })),
  ];
}
