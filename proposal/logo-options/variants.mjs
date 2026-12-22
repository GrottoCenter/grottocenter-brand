import {mkdir, readFile, writeFile} from 'node:fs/promises'
import {palette} from '../palette.mjs'
import {svg, signature, stackedSymbolFraction} from '../identity.mjs'

// Widths refer to the unpadded artwork. F includes its own protection.
export const logos = [
  {id:'E', file:'banner-fr', px:360, mm:75, use:'Primary signature'},
  {id:'A', file:'../assets/signature-fr', px:455, mm:95, use:'Shallow header'},
  {id:'B2', file:'centred-fr', px:360, mm:75, use:'Centred cover'},
  {id:'C2', file:'../assets/grottocenter-horizontal', px:144, mm:32, use:'Compact horizontal'},
  {id:'D2', file:'stacked', px:120, mm:27, use:'Compact stacked'},
  {id:'F', file:'avatar-transparent', px:48, mm:12, use:'Square avatar'}
]

const inks = {black:'000000', midnight:palette.midnight, white:'FFFFFF'}
export const modes = [...Object.keys(inks),'on-midnight']

function symbolHeight(id,width) {
  if (id === 'F') return width/(1+signature.aspect)
  if (id === 'B2' || id === 'D2') {
    return width * (id === 'B2' ? .81 : 1) * stackedSymbolFraction / signature.aspect
  }
  return 126.36
}

function onMidnight(white, margin, width, height) {
  const label = white.match(/<title>(.*?)<\/title>/)[1]
  const art = white.slice(white.indexOf('</title>') + 8,white.lastIndexOf('</svg>'))
  const w = width + 2 * margin
  const h = height + 2 * margin
  return svg(w,h,`<rect width="${w}" height="${h}" fill="#${palette.midnight}"/>
<g transform="translate(${margin} ${margin})">${art}</g>`,label)
}

export async function makeVariants(page) {
  for (const mode of modes) await mkdir('variants/'+mode,{recursive:true})
  for (const logo of logos) {
    const original = await readFile(logo.file+'.svg','utf8')
    const [width,height] = original.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number)
    const margin = symbolHeight(logo.id,width)/2
    logo.clear = margin / width
    const variants = {}
    for (const [mode,ink] of Object.entries(inks)) {
      variants[mode] = original.replace(/fill="#[\da-f]{6}"/gi, 'fill="#'+ink+'"')
    }
    variants['on-midnight'] = onMidnight(variants.white,logo.id==='F'?0:margin,width,height)
    for (const [mode,source] of Object.entries(variants)) {
      const base = 'variants/'+mode+'/'+logo.id
      await writeFile(base+'.svg',source)
      const pixels = logo.id==='F' ? 1024 : 2400
      const panel = mode==='on-midnight'
      const background = panel ? '#'+palette.midnight : 'transparent'
      await page.setContent(`<style>html{background:${background}}body{margin:0}img{display:block}</style><img width="${pixels}" src="data:image/svg+xml,${encodeURIComponent(source)}">`)
      await page.evaluate(()=>document.images[0].decode())
      await page.locator('img').screenshot({path:base+'.png',omitBackground:!panel})
    }
  }
}
