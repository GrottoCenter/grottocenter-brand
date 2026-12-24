import { t } from './language.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { open } from 'fontkit'
import { palette } from './palette.mjs'

export const slogan = t("Partager, comprendre et protéger le monde souterrain.", "Share, understand and protect the underground world.")
export const credit = t("Un projet de l’association Wikicaves", "A Wikicaves project")
export const tracking = -0.02

export const signature = {aspect: 195.56 / 126.36, gap: 0.25}
export const stackedSymbolFraction = .42 // Relative to the name width.

// Align the baseline with the bottom of the blue bar. Allow the
// round letters to extend a little below that baseline in the viewBox.
export function horizontalLogo(symbol, name, {fraction = .80, line} = {}) {
  const left = symbol.width + symbol.height * signature.gap
  const scale = symbol.height * fraction / name.height
  const y = symbol.height - name.baseline * scale
  const art = symbol.art + `<g transform="translate(${left} ${y}) scale(${scale})">${name.art}</g>`
  const width = left + scale * name.width
  if (!line) return svg(width, y + name.height * scale, art)

  // The primary signature adds the slogan below the horizontal logo.
  const lineY = symbol.height * 1.24
  const lineScale = width / line.width
  const banner = art + `\n<g transform="translate(0 ${lineY}) scale(${lineScale})">${line.art}</g>`
  return svg(width, lineY + line.height * lineScale, banner, 'Grottocenter — ' + slogan)
}

// The two t's form an arch under their shared crossbar. This outline is specific to the
// Grottocenter name in Figtree Bold, in the font's original design units.
const doubleT = 'M260 -12Q95 -12 95 146V388H14V500H95V656H227V500H463V656H595V500H720V388H595'
  + 'V175Q595 110 650 110Q672 110 697 128L743 29Q691 -12 631 -12Q463 -12 463 146V288'
  + 'C463 354 420 388 345 388C270 388 227 354 227 288'
  + 'V175Q227 110 279 110Q300 110 320 125L361 26Q317 -12 260 -12Z'

export function wordmarkOutline(font) {
  const run = font.layout('Grottocenter')
  if (font.unitsPerEm !== 1000 || run.glyphs.length !== 12 || run.bbox.maxY !== 712 ||
      ![3,4].every(i => run.glyphs[i].codePoints[0] === 116))
    throw Error('Check the double t against the Figtree Bold master')
  // The shared contour brings the second stem 14 units closer to the first.
  return drawRun(run, font.unitsPerEm * tracking, { index:3, path:doubleT, adjustment:-14 })
}

// Keep the shaped kerning when converting text to portable artwork.
export function outline(font, text, letterSpacing = 0) {
  return drawRun(font.layout(text), font.unitsPerEm * letterSpacing)
}

function drawRun(run, spacing, pair) {
  const {minX, minY, maxX, maxY} = run.bbox
  const width = maxX - minX + spacing * (run.glyphs.length - 1) + (pair?.adjustment ?? 0)
  const height = maxY - minY
  let x = -minX
  const letters = run.glyphs.map((glyph, i) => {
    const pos = run.positions[i]
    if (pair && i === pair.index + 1) {
      x += pos.xAdvance + spacing + pair.adjustment
      return ''
    }
    const d = pair?.index === i ? pair.path : glyph.path.toSVG()
    const path = d && `<path transform="translate(${x + pos.xOffset} ${pos.yOffset})" d="${d}"/>`
    x += pos.xAdvance + spacing
    return path
  }).filter(Boolean).join('\n')
  const art = `<g transform="translate(0 ${maxY}) scale(1 -1)" fill="#${palette.midnight}">\n${letters}\n</g>`
  return {width, height, art, baseline:maxY}
}

export function svg(w, h, art, label = 'Grottocenter') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
<title>${label}</title>
${art}
</svg>\n`
}

export async function makeWordmarks() {
  const figtree = await open('node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2')
  const noto = await open('node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2')
  const wordmark = wordmarkOutline(figtree)
  const {width, height, art:name} = wordmark
  await writeFile('assets/wordmark.svg', svg(width, height, name))

  // Use the original emblem paths at their native scale.
  const emblem = await readFile('assets/grottocenter.svg', 'utf8')
  const paths = emblem.slice(emblem.indexOf('<path'), emblem.indexOf('</svg>'))
  const symbolHeight = 126.36
  const symbol = {width:195.56, height:symbolHeight, art:paths}
  await writeFile('assets/grottocenter-horizontal.svg', horizontalLogo(symbol, wordmark))

  const line = outline(noto, slogan)
  await writeFile('logo-options/banner-fr.svg',horizontalLogo(symbol, wordmark, {line}))
}
