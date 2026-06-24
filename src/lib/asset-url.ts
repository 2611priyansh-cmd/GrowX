/** Resolve a public asset path for any Vite `base` (including subpath deploys). */
export function assetUrl(path: string): string {
  const normalized = path.replace(/^\//, "")
  return `${import.meta.env.BASE_URL}${normalized}`
}
