import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { getPosts, postHref, url } from '../data'

export const GET: APIRoute = async (context) => {
  const posts = await getPosts()
  return rss({
    title: `N Akita's SubBlog`,
    description: 'N Akita の技術メモ',
    // チャンネルのリンクは base 付きのトップページにする
    site: new URL(url(), context.site).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: postHref(post),
    })),
    customData: '<language>ja</language>',
  })
}
