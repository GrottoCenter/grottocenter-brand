import { readFile, writeFile } from 'node:fs/promises'
import { open } from 'fontkit'
import { palette } from './palette.mjs'

export const slogan = 'Partager, comprendre et protéger le monde souterrain.'
export const credit = 'Un projet de l’association Wikicaves'
export const tracking = -0.02

// B2 proportions, in units of one symbol height. The gap starts at the
// visible edge of the G. Live text also has a 0.035 em left side bearing.
export const signature = {
  aspect: 195.56 / 126.36, gap: 0.25,
  nameSize: 60 / 79, sloganSize: 22 / 79,
  nameTop: 2 / 79, baseline: 78 / 79
}
export const signatureVariables = [
  `--tracking:${tracking}em`,
  `--symbol-height:${1 / signature.nameSize}em`,
  `--symbol-gap:${signature.gap / signature.nameSize - 0.035}em`,
  `--slogan-size:${signature.sloganSize / signature.nameSize}em`
].join(';')

// Keep the shaped kerning when converting text to portable artwork.
function outline(font, text, letterSpacing = 0) {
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

function svg(w, h, art, label = 'Grottocenter') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
<title>${label}</title>
${art}
</svg>\n`
}

export async function makeWordmarks() {
  const figtree = await open('node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2')
  const noto = await open('node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2')
  const {width, height, art:name} = outline(figtree, 'Grottocenter', tracking)
  await writeFile('assets/wordmark.svg', svg(width, height, name))

  // Use the original emblem paths at their native scale.
  const emblem = await readFile('assets/grottocenter.svg', 'utf8')
  const paths = emblem.slice(emblem.indexOf('<path'), emblem.indexOf('</svg>'))
  const scale = 80 / height
  const symbolHeight = 126.36
  const left = 195.56 + symbolHeight * signature.gap
  const combined = paths + `\n<g transform="translate(${left} 23.18) scale(${scale})">${name}</g>`
  await writeFile('assets/grottocenter-horizontal.svg', svg(left + width * scale, 126.36, combined))

  const line = outline(noto, slogan)
  const nameScale = symbolHeight * signature.nameSize / figtree.unitsPerEm
  const lineScale = symbolHeight * signature.sloganSize / noto.unitsPerEm
  const lineTop = symbolHeight * signature.baseline - line.baseline * lineScale
  const full = paths + `
<g transform="translate(${left} ${symbolHeight * signature.nameTop}) scale(${nameScale})">${name}</g>
<g transform="translate(${left} ${lineTop}) scale(${lineScale})">${line.art}</g>`
  const fullWidth = left + Math.max(width * nameScale, line.width * lineScale)
  const fullHeight = Math.max(symbolHeight, lineTop + line.height * lineScale)
  await writeFile('assets/signature-fr.svg', svg(fullWidth, fullHeight, full, 'Grottocenter — ' + slogan))
  return width / height
}
