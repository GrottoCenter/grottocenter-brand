import {readFile, writeFile} from 'node:fs/promises'
import JSZip from 'jszip'

const uri = source => 'data:image/svg+xml;base64,' + Buffer.from(source).toString('base64')
const ids = ['centred','stacked','horizontal']
const names = ['Centred signature','Stacked logo','Horizontal logo']
const labels = [
  ['32.5%','42%','50%'],
  ['37.6%','42%','50%'],
  ['Centred · 63%', 'Baseline · 80%', 'Baseline · 95%']
]

export async function compareLayouts(page, layouts) {
  const rows = layouts.map((row,i)=>row.map((source,j)=>{
    const src = uri(source)
    return `<figure class="${ids[i]}">
      <figcaption><b>${names[i]}</b> ${labels[i][j]}</figcaption>
      <img src="${src}" alt="Grottocenter">
      ${i===2 ? `<img class="small" src="${src}" alt="Grottocenter">` : ''}
    </figure>`
  }).join('')).join('')
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8">
  <title>Grottocenter · Symbol size and alignment</title>
  <style>
    @page{size:420mm 297mm;margin:0}
    @font-face{font-family:Figtree;src:url(../node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2);font-weight:700}
    @font-face{font-family:Noto;src:url(../node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2)}
    *{box-sizing:border-box}
    body,figure,h1{margin:0}
    body{color:#09212b;font:18px/1.35 Noto;print-color-adjust:exact;-webkit-print-color-adjust:exact}
    main{width:1586px;height:1121px;padding:44px 52px}
    h1,b,h2{font-family:Figtree;font-weight:700}
    h1{font-size:42px;letter-spacing:-.03em}
    header{display:flex;justify-content:space-between;align-items:center;padding-bottom:15px;border-bottom:2px solid #09212b}
    header b{font-size:16px;letter-spacing:.1em;text-transform:uppercase}
    header b:before{content:'';display:inline-block;width:46px;height:5px;background:#F57C00;vertical-align:middle;margin-right:14px}
    section{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 20px}
    h2{margin:17px 0 0;font-size:23px}
    figure{height:288px;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;background:#FAF6EE;padding:0 12px 36px;position:relative}
    figcaption{position:absolute;top:14px;left:18px;font-size:16px;color:#5D4037}
    figcaption b{font-size:18px;color:#056598;margin-right:7px}
    .centred img{width:370.37px}
    .stacked{height:252px}
    .stacked img{width:300px}
    .horizontal{justify-content:center;gap:26px;height:202px;padding:36px 0 0}
    .horizontal img{height:46px}
    .horizontal img.small{height:auto;width:185px}
    footer{margin-top:22px;border-top:1px solid #c6cfce;padding-top:16px;color:#5d4037;font-size:17px}
  </style></head>
  <body><main>
    <header><h1>Grottocenter &nbsp; / &nbsp; Symbol size and alignment</h1><b>Wikicaves · Design review</b></header>
    <section>
      <h2>1 &nbsp; Original</h2><h2>2 &nbsp; Moderate increase</h2><h2>3 &nbsp; Larger increase</h2>
      ${rows}
    </section>
    <footer><b>Centred signature and stacked logo</b> &nbsp; The name stays 300 px wide. Percentages show the symbol’s width relative to the name.<br>
    <b>Horizontal logo</b> &nbsp; Percentages compare letter height with symbol height. The smaller samples all fit the same 185 px menu space.</footer>
  </main></body></html>`)
  await page.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].map(img=>img.decode()))
    for (const box of document.querySelectorAll('figure')) {
      const label = box.querySelector('figcaption').getBoundingClientRect()
      const img = box.querySelector('img').getBoundingClientRect()
      if (label.bottom > img.top || box.scrollWidth>box.clientWidth)
        throw Error('Check spacing in '+box.innerText)
    }
  })
  await page.pdf({path:'proportions.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
  await page.locator('main').screenshot({path:'proportions.png'})

  const zip = new JSZip()
  zip.file('CREDITS.txt',await readFile('CREDITS.txt'))
  zip.file('proportions.pdf',await readFile('proportions.pdf'))
  for (const [i,row] of layouts.entries()) {
    for (const [j,source] of row.entries()) {
      const file = ids[i]+'-'+labels[i][j].toLowerCase().replace(' · ','-').replace('%','pct')
      zip.file(file+'.svg',source)
      await page.setContent(`<style>body{margin:0}img{display:block}</style><img width="2400" src="${uri(source)}">`)
      await page.evaluate(()=>document.images[0].decode())
      zip.file(file+'.png',await page.locator('img').screenshot({omitBackground:true}))
    }
  }
  await writeFile('proportions.zip',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
}
