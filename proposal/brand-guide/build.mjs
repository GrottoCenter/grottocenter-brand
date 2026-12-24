import { lang, t } from '../language.mjs'
import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'
import { book, count } from './pages.mjs'
import { checkPosterFooters } from '../poster-footer.mjs'
import { posters } from './community.mjs'
import { colourVariables } from '../palette.mjs'

const output = name => fileURLToPath(new URL(name, import.meta.url))
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  const page = await browser.newPage({viewport:{width:1123,height:794}})
  await page.goto(new URL('../package.json',import.meta.url).href)
  await page.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
    <title>Grottocenter · ${t('Charte graphique v1 · Relecture Wikicaves','Brand guide v1 · Wikicaves review')}</title>
    <link rel="stylesheet" href="layout.css">
    <link rel="stylesheet" href="brand-guide/guide.css">
    <link rel="stylesheet" href="brand-guide/community.css">
    <style>:root{${colourVariables}}</style></head>
    <body>${book}</body></html>`)
  await page.emulateMedia({media:'print'})
  await page.evaluate(async ({count,lang})=>{
    await Promise.all([...document.images].map(image=>image.decode()))
    await document.fonts.ready
    for (const name of ['Figtree','Noto','Oswald']) {
      if (!document.fonts.check('700 36px '+name)) throw Error('Missing '+name)
    }
    if (!document.fonts.check('600 48px Oswald')) throw Error('Missing Oswald 600')
    // Headings in reproduced posters and slides should stay out of the guide outline.
    for (const heading of document.querySelectorAll('.sheet h1,.club-grid h1')) heading.role='presentation'
    const pages = document.querySelectorAll('main')
    if (pages.length!==count) throw Error('Missing pages')
    for (const a of document.querySelectorAll('a[href^="#"]')) {
      if (!document.getElementById(a.hash.slice(1))) throw Error('Missing target '+a.hash)
    }
    const errors=[]
    for (const p of pages) {
      const area=p.querySelector('.content')
      if (p.scrollWidth>p.clientWidth+1 || p.scrollHeight>p.clientHeight+1) errors.push(p.id+' overflow')
      if (!area) continue
      const footer=p.querySelector(':scope > footer').getBoundingClientRect()
      const gap=footer.top-area.getBoundingClientRect().bottom
      if (gap<12) errors.push(p.id+' footer gap '+gap)
    }
    for (const title of document.querySelectorAll('.page > h2, .specimens .call, .specimens .ask')) {
      if (title.offsetHeight > parseFloat(getComputedStyle(title).lineHeight) + 1)
        errors.push('Wrapped heading '+title.textContent)
    }
    const photos = document.querySelectorAll(':is(.mission,.photo-pair,.photo-spread) figure img[src$=".webp"]')
    if (new Set([...photos].map(photo=>photo.src)).size!==6) errors.push('Missing photos')
    if(document.querySelectorAll('.club-grid figure').length!==3) errors.push('Expected three campaigns')
    if(document.querySelectorAll('.scenes .scene').length!==4) errors.push('Expected four illustrations')
    if(document.querySelectorAll('.contents a').length!==count-2) errors.push('Incomplete contents')
    if (document.querySelector('[lang]:not([lang="'+lang+'"])')) errors.push('Mixed document language')
    if (errors.length) throw Error(errors.join(', '))
  },{count,lang})
  // Chromium otherwise embeds decoded WebP and PNG pixels as very large streams.
  // Encode once per source for the PDF, retaining dimensions, framing and masters.
  const files = await page.locator('img[src^="assets/community/"]').evaluateAll(
    imgs => [...new Set(imgs.map(img => img.getAttribute('src')))])
  for (const file of files) {
    const type = file.endsWith('.webp') ? 'webp' : 'png'
    const bytes = await readFile(output('../'+file))
    await page.evaluate(async ({file,src})=>{
      const source = new Image()
      source.src = src
      await source.decode()
      const canvas = document.createElement('canvas')
      canvas.width = source.naturalWidth
      canvas.height = source.naturalHeight
      canvas.getContext('2d').drawImage(source,0,0)
      const jpg = canvas.toDataURL('image/jpeg',.95)
      await Promise.all([...document.images].filter(el=>el.getAttribute('src')===file)
        .map(img=>{ img.src=jpg; return img.decode() }))
    },{file,src:`data:image/${type};base64,${bytes.toString('base64')}`})
  }
  await page.pdf({path:output(`grottocenter-v1-${lang}.pdf`),printBackground:true,preferCSSPageSize:true,tagged:true,outline:true})
  await page.locator('main:has(.core-colours)').screenshot({path:output(`palette-${lang}.png`)})
  await page.locator('main:has(.specimens)').screenshot({path:output(`typography-${lang}.png`)})
  await page.locator('main:has(.thread-page)').screenshot({path:output(`thread-${lang}.png`)})
  await page.locator('main:has(.media)').screenshot({path:output(`imagery-${lang}.png`)})
  // Keep the preview on a pale grey field to separate the page edges.
  await page.setViewportSize({width:1420,height:1030})
  await page.evaluate(()=>{
    document.body.replaceChildren(...[1,9,11,15].map(n=>document.getElementById('p'+n)))
  })
  const previewStyle = await page.addStyleTag({content:`
    body { background:#e5e8ea; display:grid; grid-template-columns:repeat(2,674px);
           grid-template-rows:repeat(2,476px); gap:22px; padding:28px 25px }
    main { transform:scale(.6); transform-origin:top left; outline:1px solid #5d403750 }
    .page { background:white }
  `})
  await page.screenshot({path:output(`preview-${lang}.png`)})
  await previewStyle.evaluate(el=>el.remove())
  await page.setViewportSize({width:1587,height:1122})
  await page.addStyleTag({content:'@page {size:420mm 297mm; margin:0}'})
  await page.evaluate(async html=>{
    document.title=`Grottocenter · ${document.documentElement.lang==='fr'?'Trois invitations à contribuer':'Three ways to contribute'}`
    document.body.innerHTML=html
    await Promise.all([...document.images].map(img=>img.decode()))
    await document.fonts.ready
    for(const poster of document.querySelectorAll('.club-poster')){
      if(poster.scrollWidth>poster.clientWidth+1)
        throw Error('Poster overflow '+poster.innerText)
    }
  },posters.join(''))
  await page.evaluate(checkPosterFooters)
  await page.pdf({path:output(`campaigns-${lang}.pdf`),printBackground:true,preferCSSPageSize:true,tagged:true,outline:true})
  // Proof of the three final layouts, including the artwork and footer crops.
  await page.setViewportSize({width:2461,height:601})
  await page.addStyleTag({content:`
    body { display:grid; grid-template-columns:repeat(3,793.5px); grid-auto-rows:561px;
           gap:20px; padding:20px; background:#e5e8ea }
    .club-poster { transform-origin:top left; transform:scale(.5) }
  `})
  await page.screenshot({path:output(`affiches-${lang}.png`)})
  await page.setViewportSize({width:1587,height:1122})
  await page.addStyleTag({content:'body{display:block;padding:0}.club-poster{transform:none}'})
  for (const key of ['transmission','ariane','exploration']) {
    await page.evaluate(key=>{
      for (const poster of document.querySelectorAll('.club-poster'))
        poster.style.display=poster.classList.contains('club-'+key)?'grid':'none'
      document.title='Grottocenter · '+document.querySelector('.club-'+key+' h1').textContent
    },key)
    await page.screenshot({path:output(`${key}-${lang}.png`)})
    await page.pdf({path:output(`${key}-${lang}.pdf`),printBackground:true,preferCSSPageSize:true,tagged:true})
  }
  console.log('Generated '+count+' pages in '+lang)
} finally {
  await browser.close()
}
