import type { APIRoute } from 'astro';
import { getAllPosts, formatDate, stripMarkdown } from '@/utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getAllPosts();
  const payload = posts.map((post) => ({
    slug: post.slug,
    title: post.entry.data.title,
    description: post.entry.data.description,
    excerpt: post.excerpt,
    category: post.entry.data.category,
    tags: post.entry.data.tags,
    date: formatDate(post.entry.data.pubDate),
    content: stripMarkdown(post.entry.body || '').slice(0, 600),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
