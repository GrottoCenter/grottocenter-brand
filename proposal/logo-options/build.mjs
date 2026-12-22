import {readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright-core'
import {open} from 'fontkit'
import JSZip from 'jszip'
import {horizontalLogo, outline, signature, slogan, stackedSymbolFraction, svg, tracking} from '../identity.mjs'
import {palette} from '../palette.mjs'
import {compareLayouts} from './compare.mjs'
import {logos, makeVariants, modes} from './variants.mjs'
import {makeGuides} from './guides.mjs'

// The gallery shares the compact horizontal artwork with the main build.
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const font = (family, weight) =>
  open(`../node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff2`)
const name = outline(await font('figtree', 700), 'Grottocenter', tracking)
const line = outline(await font('noto-sans', 400), slogan)
const original = await readFile('../assets/grottocenter.svg', 'utf8')
const symbol = {width:195.56, height:126.36, art:original.slice(original.indexOf('<path'), original.indexOf('</svg>'))}
const label = 'Grottocenter — ' + slogan
const place = (part,x,y,scale) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${part.art}</g>`

// B and D keep the same proportions whether the slogan is present or absent.
function stacked(withSlogan, symbolFraction = stackedSymbolFraction) {
  const width = 1000
  const nameW = withSlogan ? 810 : width
  const logoW = nameW * symbolFraction
  const logoH = logoW / signature.aspect
  const nameY = logoH + .25 * logoH
  const nameBottom = nameY + nameW * name.height / name.width
  const art = place(symbol,(width-logoW)/2,0,logoW/symbol.width)
    + place(name,(width-nameW)/2,nameY,nameW/name.width)
  if (!withSlogan) return svg(width,nameBottom,art)
  const lineY = nameBottom + 32
  return svg(width,lineY + width*line.height/line.width,art+place(line,0,lineY,width/line.width),label)
}

const horizontal = horizontalLogo(symbol,name)
const banner = horizontalLogo(symbol,name,{line})

// F includes its own light field. A circular crop keeps all three colours.
const size = 1024
const scale = size / (symbol.width + symbol.height)
const avatarArt = place(symbol,(size-symbol.width*scale)/2,(size-symbol.height*scale)/2,scale)
const avatar = svg(size,size,`<rect width="${size}" height="${size}" fill="#${palette.paper}"/>` + avatarArt)
const transparent = svg(size,size,avatarArt)
const layouts = {
  'centred-fr':stacked(true), stacked:stacked(false),
  '../assets/grottocenter-horizontal':horizontal,
  'banner-fr':banner, avatar, 'avatar-transparent':transparent
}
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  const page = await browser.newPage({viewport:{width:1600,height:1132}})
  await page.goto(new URL('../package.json',import.meta.url).href)
  for (const [file,source] of Object.entries(layouts)) {
    await writeFile(file+'.svg',source)
    const pngWidth = file.startsWith('avatar') ? size : 2400
    await page.setContent(`<style>body{margin:0}img{display:block}</style><img width="${pngWidth}" src="data:image/svg+xml,${encodeURIComponent(source)}">`)
    await page.evaluate(()=>document.images[0].decode())
    await page.locator('img').screenshot({path:file+'.png',omitBackground:true})
  }
  await makeVariants(page)
  if (process.env.GROTTO_REVIEW_LANG) {
    await makeGuides(page,logos)
  } else {
    await page.goto(new URL('index.html',import.meta.url).href)
    await page.emulateMedia({media:'print'})
    await page.evaluate(async entries=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>img.decode()))
      for (const {id,px,clear} of entries) {
        const box = [...document.querySelectorAll('figure')].find(el=>el.querySelector('.key').textContent===id)
        const panelWidth = id==='F' ? px : Math.ceil(px*(1+2*clear))
        if (+box.dataset.min!==px || +box.dataset.panel!==panelWidth)
          throw Error('Gallery size mismatch for '+id+' (expected '+px+', '+panelWidth+')')
      }
      for (const box of document.querySelectorAll('main,figure,.art')) {
        if (box.scrollWidth>box.clientWidth+1 || box.scrollHeight>box.clientHeight+1)
          throw Error('Overflow in '+box.className)
      }
    },logos)
    await page.pdf({path:'logos.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
    await page.locator('main').screenshot({path:'logos.png'})
    await makeGuides(page,logos)
    if (process.argv.includes('--study')) {
      // Keep the original centred C1 only in the historical comparison.
      const left = symbol.width + symbol.height * signature.gap
      const centredScale = 80 / name.height
      const art = symbol.art + '\n' + place(name,left,23.18,centredScale)
      const originalC = svg(left + name.width * centredScale,symbol.height,art)
      await compareLayouts(page, [
        [stacked(true,263/810), layouts['centred-fr'], stacked(true,.50)],
        [stacked(false,.376), layouts.stacked, stacked(false,.50)],
        [originalC, horizontal, horizontalLogo(symbol,name,{fraction:.95})]
      ])
    }
  }
} finally {
  await browser.close()
}

if (!process.env.GROTTO_REVIEW_LANG) {
  const zip = new JSZip()
  zip.file('CREDITS.txt',await readFile('CREDITS.txt'))
  for (const {id,file} of logos) {
    for (const ext of ['svg','png']) {
      const variant = file.split('/').pop().replace(/^grottocenter-/, '')
      zip.file(`colour/${id}-grottocenter-${variant}.${ext}`,await readFile(file+'.'+ext))
      for (const mode of modes) {
        const path = `${mode}/${id}.${ext}`
        zip.file(path,await readFile('variants/'+path))
      }
    }
  }
  zip.file('logos.pdf',await readFile('logos.pdf'))
  zip.file('usage.pdf',await readFile('usage.pdf'))
  for (const ext of ['svg','png']) {
    zip.file('colour/F-grottocenter-avatar-ivory.'+ext,await readFile('avatar.'+ext))
  }
  await writeFile('grottocenter-logos.zip',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
}
