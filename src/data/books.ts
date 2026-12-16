import { type CollectionEntry, getCollection } from 'astro:content'
import { url } from './posts'

export type Doc = CollectionEntry<'docs'>

/** `books/<slug>/<n>` 形式の ID から本のスラッグと章番号を取り出す */
export function parseChapterId(id: string): { book: string; chapter: number } | undefined {
  const match = id.match(/^books\/([^/]+)\/(\d+)$/)
  return match?.[1] && match[2] ? { book: match[1], chapter: Number(match[2]) } : undefined
}

export const docHref = (doc: Doc) => url(`${doc.id}/`)

/** 本の表紙ページ (`books/<slug>/index.mdx`) を返す */
export async function getBooks(): Promise<Doc[]> {
  const docs = await getCollection('docs')
  return docs.filter((doc) => /^books\/[^/]+$/.test(doc.id))
}

/** 本の章を章番号順に返す */
export async function getChapters(book: string): Promise<{ chapter: number; doc: Doc }[]> {
  const docs = await getCollection('docs')
  return docs
    .flatMap((doc) => {
      const parsed = parseChapterId(doc.id)
      return parsed?.book === book ? [{ chapter: parsed.chapter, doc }] : []
    })
    .sort((a, b) => a.chapter - b.chapter)
}
