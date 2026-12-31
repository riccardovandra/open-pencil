/**
 * The families the editor ships for UP Docs besides Inter: open fonts (SIL Open Font License, its
 * text beside each family's files) copied unchanged from github.com/google/fonts at
 * d50d12f162efc7bde4ce60f64b03949c56c9f317. To add one, put its files and licence in `files/` and
 * list it here.
 */
import {
  namesWeight,
  parseFontStyle,
  standardStyleName,
  type ParsedFontStyle
} from '@open-pencil/scene-graph/font-style'

type ShippedFamily = {
  family: string
  /** The start of the family's file names in `files/`. */
  file: string
  weights: readonly number[]
  /** One file per slant draws every weight; otherwise each face has a file of its own. */
  variable: boolean
}

const PLEX_WEIGHTS = [400, 500, 600, 700]

export const UP_DOCS_FAMILIES: readonly ShippedFamily[] = [
  {
    family: 'DM Sans',
    file: 'DMSans',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: true
  },
  { family: 'IBM Plex Mono', file: 'IBMPlexMono', weights: PLEX_WEIGHTS, variable: false },
  {
    family: 'IBM Plex Sans Condensed',
    file: 'IBMPlexSansCondensed',
    weights: PLEX_WEIGHTS,
    variable: false
  },
  {
    family: 'JetBrains Mono',
    file: 'JetBrainsMono',
    weights: [100, 200, 300, 400, 500, 600, 700, 800],
    variable: true
  },
  {
    family: 'Montserrat',
    file: 'Montserrat',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    variable: true
  },
  {
    family: 'Nunito',
    file: 'Nunito',
    weights: [200, 300, 400, 500, 600, 700, 800, 900],
    variable: true
  },
  {
    family: 'Plus Jakarta Sans',
    file: 'PlusJakartaSans',
    weights: [200, 300, 400, 500, 600, 700, 800],
    variable: true
  },
  {
    family: 'Source Serif 4',
    file: 'SourceSerif4',
    weights: [200, 300, 400, 500, 600, 700, 800, 900],
    variable: true
  }
]

type ShippedFace = ParsedFontStyle & { style: string }

/** A shipped family's faces, upright then italic, named as Google Fonts names them. */
export function upDocsFaces({ weights }: ShippedFamily): ShippedFace[] {
  return [false, true].flatMap((italic) =>
    weights.map((weight) => ({ weight, italic, style: standardStyleName(weight, italic) }))
  )
}

/** The file that draws a face, or null for a face the editor does not ship. */
export function upDocsFontFile(family: string, style: string): string | null {
  const shipped = UP_DOCS_FAMILIES.find((candidate) => candidate.family === family)
  // A style named apart from its weight ("Condensed Bold") is a face none of these families has.
  if (!shipped || !namesWeight(style)) return null
  const { weight, italic } = parseFontStyle(style)
  if (!shipped.weights.includes(weight)) return null
  if (shipped.variable) return `${shipped.file}-Variable${italic ? '-Italic' : ''}.ttf`
  return `${shipped.file}-${standardStyleName(weight, italic).replace(' ', '')}.ttf`
}
