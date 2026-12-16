import { type CollectionEntry, getCollection } from 'astro:content'

export type Post = CollectionEntry<'docs'> & { data: { date: Date } }

export const PER_PAGE = 10

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** サイト内パスに `base` を付ける */
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`

export const postHref = (post: Post) => url(`${post.id}/`)

export const postsHref = (page = 1) => url(page > 1 ? `posts/page/${page}/` : 'posts/')

export const tagHref = (tag: string, page = 1) =>
  url(`tags/${encodeURIComponent(tag)}/${page > 1 ? `${page}/` : ''}`)

const isPost = (entry: CollectionEntry<'docs'>): entry is Post =>
  entry.id.startsWith('posts/') && entry.data.date !== undefined

/** 記事を新しい順に返す。下書きは本番ビルドでは除外する */
export async function getPosts(): Promise<Post[]> {
  const docs = await getCollection('docs')
  return docs
    .filter(isPost)
    .filter((post) => !(import.meta.env.PROD && post.data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

/** タグと記事数を、記事数の多い順 → 名前順で返す */
export function countTags(posts: Post[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export const totalPages = (count: number) => Math.max(1, Math.ceil(count / PER_PAGE))

export const pageOf = <T>(items: T[], page: number) =>
  items.slice((page - 1) * PER_PAGE, page * PER_PAGE)
