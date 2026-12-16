// @ts-check
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import mermaid from 'astro-mermaid'
import starlightCodeblockFullscreen from 'starlight-codeblock-fullscreen'
import starlightHeadingBadges from 'starlight-heading-badges'
import starlightImageZoom from 'starlight-image-zoom'
import starlightLinksValidator from 'starlight-links-validator'
import starlightScrollToTop from 'starlight-scroll-to-top'

// https://astro.build/config
export default defineConfig({
  site: 'https://nakita628.github.io',
  base: '/sub-blog',
  trailingSlash: 'always',

  integrations: [
    // mermaid は Starlight より前に置く必要がある
    mermaid({ autoTheme: true, enableLog: false }),
    starlight({
      title: `N Akita's SubBlog`,
      description: 'N Akita の技術メモ。Python や TypeScript の小ネタを置いています。',
      logo: {
        src: './src/assets/logo.svg',
        alt: '',
      },
      // 日本語のみのサイト。`root` ロケールなので URL に /ja/ は付かない。
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nakita628' },
        { icon: 'rss', label: 'RSS', href: '/sub-blog/rss.xml' },
      ],
      sidebar: [
        { label: 'ホーム', link: '/' },
        { label: '記事一覧', link: '/posts/' },
        { label: 'タグ', link: '/tags/' },
        {
          label: '年別',
          collapsed: true,
          items: [{ autogenerate: { directory: 'posts', collapsed: true } }],
        },
        {
          label: '本',
          items: [
            { label: '本棚', link: '/books/' },
            {
              label: '焚き火のそばで読む Git 入門',
              collapsed: true,
              items: [{ autogenerate: { directory: 'books/git' } }],
            },
          ],
        },
      ],
      customCss: [
        // Tailwind を含むファイルを最初に置く
        './src/styles/global.css',
        '@fontsource-variable/noto-sans-jp',
        '@fontsource-variable/jetbrains-mono',
      ],
      components: {
        Footer: './src/components/overrides/Footer.astro',
        Hero: './src/components/overrides/Hero.astro',
        PageTitle: './src/components/overrides/PageTitle.astro',
      },
      routeMiddleware: './src/routeData.ts',
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/nakita628/sub-blog/edit/main/',
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      expressiveCode: {
        styleOverrides: { borderRadius: '0.5rem' },
      },
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'alternate',
            type: 'application/rss+xml',
            title: `N Akita's SubBlog`,
            href: '/sub-blog/rss.xml',
          },
        },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#ea580c' } },
      ],
      plugins: [
        starlightLinksValidator({
          // src/pages 配下のカスタムページは検証できないので除外する
          exclude: ['/sub-blog/posts/', '/sub-blog/tags/', '/sub-blog/tags/**'],
        }),
        starlightImageZoom(),
        starlightHeadingBadges(),
        starlightCodeblockFullscreen({
          fullscreenButtonTooltip: '全画面で表示',
        }),
        starlightScrollToTop({
          tooltipText: 'ページの先頭へ',
          showProgressRing: true,
          progressRingColor: '#f97316',
        }),
      ],
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
})
