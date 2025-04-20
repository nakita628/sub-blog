// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import tailwind from '@astrojs/tailwind'

// https://astro.build/config
export default defineConfig({
  base: 'sub-blog',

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
