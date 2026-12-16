import { type StarlightRouteData, defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { getPosts, postHref } from './data'

/**
 * 記事ページの「前へ / 次へ」を、サイドバー順ではなく日付順の記事同士でつなぐ。
 * フロントマターに prev / next を手書きする必要はない。
 */
export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute
  sortPostGroups(route.sidebar)

  const posts = await getPosts()
  const index = posts.findIndex((post) => post.id === route.id)
  if (index === -1) return

  const link = (post: (typeof posts)[number] | undefined) =>
    post && {
      type: 'link' as const,
      label: post.data.title,
      href: postHref(post),
      isCurrent: false,
      badge: undefined,
      attrs: {},
    }

  // posts は新しい順なので、古い記事が「前へ」になる
  route.pagination.prev = link(posts[index + 1])
  route.pagination.next = link(posts[index - 1])
})

type SidebarEntry = StarlightRouteData['sidebar'][number]

/** `/posts/2025/10/` のような記事 URL の末尾の番号。記事以外は undefined */
const postNumber = (entry: SidebarEntry) =>
  entry.type === 'link' ? entry.href.match(/\/posts\/\d{4}\/(\d+)\/?$/)?.[1] : undefined

/**
 * 自動生成のサイドバーはファイル名の文字列順 (1, 10, 11, 2, ...) になるので、
 * 記事だけが並ぶグループを番号順に並べ替える。
 */
function sortPostGroups(entries: SidebarEntry[]) {
  for (const entry of entries) {
    if (entry.type !== 'group') continue
    sortPostGroups(entry.entries)
    if (entry.entries.every((child) => postNumber(child) !== undefined)) {
      entry.entries.sort((a, b) => Number(postNumber(a)) - Number(postNumber(b)))
    }
  }
}
