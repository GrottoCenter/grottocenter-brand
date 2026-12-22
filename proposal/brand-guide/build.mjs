import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import { book, count } from './pages.mjs'
import { colourVariables } from '../palette.mjs'
import { signatureVariables } from '../identity.mjs'

const output = name => fileURLToPath(new URL(name, import.meta.url))
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  const page = await browser.newPage({viewport:{width:1123,height:794}})
  await page.goto(new URL('../package.json',import.meta.url).href)
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>Grottocenter · Brand guide v1 · Wikicaves review</title>
    <link rel="stylesheet" href="layout.css">
    <link rel="stylesheet" href="visual-language/proof.css">
    <link rel="stylesheet" href="brand-guide/guide.css">
    <style>:root{${colourVariables}${signatureVariables}}</style></head>
    <body>${book}</body></html>`)
  await page.emulateMedia({media:'print'})
  await page.evaluate(async count=>{
    await Promise.all([...document.images].map(image=>image.decode()))
    await document.fonts.ready
    for (const name of ['Figtree','Noto','Oswald']) {
      if (!document.fonts.check('700 36px '+name)) throw Error('Missing '+name)
    }
    // Headings in reproduced posters and slides should stay out of the guide outline.
    for (const heading of document.querySelectorAll('.sheet h1')) heading.role='presentation'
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
    if (errors.length) throw Error(errors.join(', '))
  },count)
  await page.pdf({path:output('grottocenter-brand-guide-v1.pdf'),printBackground:true,preferCSSPageSize:true,tagged:true,outline:true})
  // Keep the preview on a pale grey field to separate the page edges.
  await page.setViewportSize({width:1420,height:1030})
  await page.evaluate(()=>{
    document.body.replaceChildren(...[1,4,9,13].map(n=>document.getElementById('p'+n)))
  })
  await page.addStyleTag({content:`
    body { background:#e5e8ea; display:grid; grid-template-columns:repeat(2,674px);
           grid-template-rows:repeat(2,476px); gap:22px; padding:28px 25px }
    main { transform:scale(.6); transform-origin:top left; outline:1px solid #5d403750 }
    .page { background:white }
  `})
  await page.screenshot({path:output('preview.png')})
  console.log('Generated '+count+' pages and preview.png')
} finally {
  await browser.close()
}
