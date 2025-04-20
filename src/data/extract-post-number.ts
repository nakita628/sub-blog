/**
 * extractPostNumber
 * @param { string } filePath
 * @param { string } basePath
 * @returns { string | null }
 */
export function extractPostNumber(filePath: string, basePath: string): string | null {
  const match = filePath.match(/\/posts\/(\d{4})\/(\d+)\.md$/)
  const result = match ? { year: match[1], number: match[2] } : null
  return result ? `${basePath}/${result.year}/${result.number}` : null
}
