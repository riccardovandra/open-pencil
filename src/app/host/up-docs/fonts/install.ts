/**
 * Offers the shipped families (`./families.ts`) as the host's own fonts. Inside UP Docs the editor
 * reaches only its own origin, so it asks no font service; these files come with the build, and
 * each is read when a design first uses it.
 */
import { fontManager } from '@open-pencil/core/text'

import { UP_DOCS_FAMILIES, upDocsFaces, upDocsFontFile } from './families'

/** Where the build put each file; read only inside UP Docs, as only Vite has `import.meta.glob`. */
function fontFileURLs(): Record<string, string> {
  return import.meta.glob<string>('./files/*.ttf', {
    query: '?url',
    import: 'default',
    eager: true
  })
}

export function installUpDocsFonts(): void {
  const urls = fontFileURLs()
  fontManager.setHostFontCatalog(
    UP_DOCS_FAMILIES.map((shipped) => ({ family: shipped.family, faces: upDocsFaces(shipped) }))
  )
  fontManager.setHostFontLoader(async (family, style) => {
    const file = upDocsFontFile(family, style)
    const url = file && urls[`./files/${file}`]
    if (!url) return null
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Font file ${file} answered ${response.status}`)
    return response.arrayBuffer()
  })
}
