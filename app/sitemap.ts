import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/app/lib/posts';
import { SITE_URL, isoDate } from '@/app/lib/site';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/blogs`, lastModified: isoDate(posts[0]?.date ?? '') },
    { url: `${SITE_URL}/products` },
    { url: `${SITE_URL}/about` },
    // Without a date when it is unknown: a made-up one teaches Google to ignore them all
    ...posts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: isoDate(post.date),
    })),
  ];
}
