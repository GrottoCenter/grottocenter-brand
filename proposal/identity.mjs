import { t } from './language.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { open } from 'fontkit'
import { palette } from './palette.mjs'

export const slogan = t("Partager, comprendre et protéger le monde souterrain.", "Share, understand and protect the underground world.")
export const credit = t("Un projet de l’association Wikicaves", "A Wikicaves project")
export const tracking = -0.02

// Horizontal signature with slogan (A), in units of one symbol height. The gap starts at the
// visible edge of the G. Live text also has a 0.035 em left side bearing.
export const signature = {
  aspect: 195.56 / 126.36, gap: 0.25,
  nameSize: 60 / 79, sloganSize: 22 / 79,
  nameTop: 2 / 79, baseline: 78 / 79
}
export const stackedSymbolFraction = .42 // B2 and D2, relative to name width

// C2 and E align the baseline with the bottom of the blue bar. Allow the
// round letters to extend a little below that baseline in the viewBox.
export function horizontalLogo(symbol, name, {fraction = .80, line} = {}) {
  const left = symbol.width + symbol.height * signature.gap
  const scale = symbol.height * fraction / name.height
  const y = symbol.height - name.baseline * scale
  const art = symbol.art + `<g transform="translate(${left} ${y}) scale(${scale})">${name.art}</g>`
  const width = left + scale * name.width
  if (!line) return svg(width, y + name.height * scale, art)

  // E adds a full-width slogan below the same artwork as C2.
  const lineY = symbol.height * 1.24
  const lineScale = width / line.width
  const banner = art + `\n<g transform="translate(0 ${lineY}) scale(${lineScale})">${line.art}</g>`
  return svg(width, lineY + line.height * lineScale, banner, 'Grottocenter — ' + slogan)
}

export const signatureVariables = [
  `--tracking:${tracking}em`,
  `--symbol-height:${1 / signature.nameSize}em`,
  `--symbol-gap:${signature.gap / signature.nameSize - 0.035}em`,
  `--slogan-size:${signature.sloganSize / signature.nameSize}em`
].join(';')

// Keep the shaped kerning when converting text to portable artwork.
export function outline(font, text, letterSpacing = 0) {
  const run = font.layout(text)
  const spacing = font.unitsPerEm * letterSpacing
  const {minX, minY, maxX, maxY} = run.bbox
  const width = maxX - minX + spacing * (run.glyphs.length - 1)
  const height = maxY - minY
  let x = -minX
  const letters = run.glyphs.map((glyph, i) => {
    const pos = run.positions[i]
    const d = glyph.path.toSVG()
    const path = d && `<path transform="translate(${x + pos.xOffset} ${pos.yOffset})" d="${d}"/>`
    x += pos.xAdvance + spacing
    return path
  }).join('\n')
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
  const wordmark = outline(figtree, 'Grottocenter', tracking)
  const {width, height, art:name} = wordmark
  await writeFile('assets/wordmark.svg', svg(width, height, name))

  // Use the original emblem paths at their native scale.
  const emblem = await readFile('assets/grottocenter.svg', 'utf8')
  const paths = emblem.slice(emblem.indexOf('<path'), emblem.indexOf('</svg>'))
  const symbolHeight = 126.36
  const left = 195.56 + symbolHeight * signature.gap
  const symbol = {width:195.56, height:symbolHeight, art:paths}
  await writeFile('assets/grottocenter-horizontal.svg', horizontalLogo(symbol, wordmark))

  const line = outline(noto, slogan)
  await writeFile('logo-options/banner-fr.svg',horizontalLogo(symbol, wordmark, {line}))
  const nameScale = symbolHeight * signature.nameSize / figtree.unitsPerEm
  const lineScale = symbolHeight * signature.sloganSize / noto.unitsPerEm
  const lineTop = symbolHeight * signature.baseline - line.baseline * lineScale
  const full = paths + `
<g transform="translate(${left} ${symbolHeight * signature.nameTop}) scale(${nameScale})">${name}</g>
<g transform="translate(${left} ${lineTop}) scale(${lineScale})">${line.art}</g>`
  const fullWidth = left + Math.max(width * nameScale, line.width * lineScale)
  const fullHeight = Math.max(symbolHeight, lineTop + line.height * lineScale)
  await writeFile('assets/signature-fr.svg', svg(fullWidth, fullHeight, full, 'Grottocenter — ' + slogan))
}
