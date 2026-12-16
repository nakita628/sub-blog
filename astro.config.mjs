// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import tailwind from '@astrojs/tailwind'

// https://astro.build/config
export default defineConfig({
  base: 'sub-blog',
  // GitHub Pages serves `1.html` at `/1` without a trailing-slash redirect,
  // which keeps the relative links between pages working.
  build: { format: 'file' },

  integrations: [
    tailwind(),
    starlight({
      // logo: {
      //   src: './src/assets/houston.webp',
      // },
      title: `N Akita's SubBlog`,
      social: {
        github: 'https://github.com/nakita628',
      },
      sidebar: [
        {
          label: 'Posts',
          link: '/1',
        },
        {
          label: 'Tags',
          link: '/tags',
        },
      ],
      // title: 'My Docs',
    }),
  ],
})
