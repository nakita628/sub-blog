import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { getPosts, postHref } from './data'

/**
 * 記事ページの「前へ / 次へ」を、サイドバー順ではなく日付順の記事同士でつなぐ。
 * フロントマターに prev / next を手書きする必要はない。
 */
export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute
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
