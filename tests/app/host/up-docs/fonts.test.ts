import { describe, expect, test } from 'bun:test'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { UP_DOCS_FAMILIES, upDocsFaces, upDocsFontFile } from '@/app/host/up-docs/fonts/families'

const files = join(import.meta.dir, '../../../../src/app/host/up-docs/fonts/files')

describe('fonts shipped for UP Docs', () => {
  test('every face listed has its file, and every file and licence is used', () => {
    const used = new Set<string>()
    for (const shipped of UP_DOCS_FAMILIES) {
      expect(existsSync(join(files, `${shipped.file}-OFL.txt`))).toBe(true)
      for (const face of upDocsFaces(shipped)) {
        const file = upDocsFontFile(shipped.family, face.style)
        expect(file && existsSync(join(files, file)), `${shipped.family} ${face.style}`).toBe(true)
        if (file) used.add(file)
      }
    }
    expect(
      readdirSync(files)
        .filter((file) => file.endsWith('.ttf'))
        .sort()
    ).toEqual([...used].sort())
  })

  test('finds a face by either spelling of its style', () => {
    expect(upDocsFontFile('IBM Plex Sans Condensed', 'SemiBold')).toBe(
      'IBMPlexSansCondensed-SemiBold.ttf'
    )
    expect(upDocsFontFile('IBM Plex Mono', 'Semi Bold Italic')).toBe(
      'IBMPlexMono-SemiBoldItalic.ttf'
    )
    expect(upDocsFontFile('Nunito', 'Bold')).toBe('Nunito-Variable.ttf')
    expect(upDocsFontFile('Nunito', 'Italic')).toBe('Nunito-Variable-Italic.ttf')
  })

  test('has no file for a family or face it does not ship', () => {
    expect(upDocsFontFile('Comic Sans MS', 'Regular')).toBeNull()
    expect(upDocsFontFile('IBM Plex Mono', 'Thin')).toBeNull()
    expect(upDocsFontFile('Nunito', 'Condensed Bold')).toBeNull()
  })
})
