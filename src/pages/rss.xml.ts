import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/config/site';
import { getAllPosts } from '@/utils/posts';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site || SITE.url,
    items: posts.map((post) => ({
      title: post.entry.data.title,
      pubDate: post.entry.data.pubDate,
      description: post.excerpt,
      link: `/posts/${post.slug}/`,
      categories: [post.entry.data.category, ...post.entry.data.tags],
    })),
    customData: '<language>zh-cn</language>',
  });
}
