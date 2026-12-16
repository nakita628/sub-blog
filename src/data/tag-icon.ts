import type { StarlightIcon } from '@astrojs/starlight/types'

const icons: Record<string, StarlightIcon> = {
  Astro: 'astro',
  Docker: 'seti:docker',
  Git: 'seti:git',
  'GitHub Actions': 'github',
  Prisma: 'seti:prisma',
  Python: 'seti:python',
  SQL: 'seti:db',
  TypeScript: 'seti:typescript',
}

export const tagIcon = (tag: string): StarlightIcon | undefined => icons[tag]
