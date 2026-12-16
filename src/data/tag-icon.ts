import type { StarlightIcon } from '@astrojs/starlight/types'

const icons: Record<string, StarlightIcon> = {
  Python: 'seti:python',
  Prisma: 'seti:prisma',
  TypeScript: 'seti:typescript',
}

export const tagIcon = (tag: string): StarlightIcon | undefined => icons[tag]
