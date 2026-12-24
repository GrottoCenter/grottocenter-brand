import {chromium} from 'playwright-core'
import {fileURLToPath} from 'node:url'
import {colourVariables} from '../../palette.mjs'
import {checkPosterFooters, addEntrance} from '../../poster-footer.mjs'
import {clubPoster} from '../community.mjs'

const file = name=>fileURLToPath(new URL(name,import.meta.url))
const art = `<div class="journey">
  <img class="print" src="brand-guide/proposition-sortie-v3/traversee-mains.png" alt="Un spéléo franchit un gouffre sur une tyrolienne tendue entre la description consultée sur un téléphone et sa correction sur un ordinateur.">
  <svg class="scene-overlay" viewBox="0 0 1839 855" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-label="Description du Gouffre des Pins. Après la tyrolienne, la mention du cairn est barrée et remplacée par un repère sur la paroi.">
    <!-- The underlines run into the two physical ends of the rope. -->
    <path d="M149 279 L311 298 Q324 300 340 304 M1392 304 Q1400 302 1417 300 L1769 259"
          fill="none" stroke="#f57c00" stroke-width="6.3" stroke-linecap="round"/>
    <g transform="translate(137 141) skewY(8)">
      <image href="assets/grottocenter-horizontal.svg" width="188" height="23.2"/>
      <g font-size="35" font-weight="700" letter-spacing="-1.1">
        <text x="6" y="77">Gouffre</text>
        <text x="6" y="116">des Pins</text>
      </g>
    </g>
    <g transform="translate(149 335) skewY(4)">
      <text font-size="24" font-weight="700" fill="var(--brown)">Description</text>
      <g font-size="27" letter-spacing="-.5">
        <text y="57">Après la</text>
        <text y="95">tyrolienne,</text>
        <text y="133">un cairn</text>
        <text y="171">marque</text>
        <text y="209">la suite.</text>
      </g>
    </g>
    <g transform="translate(1422 204) skewY(-7.3) skewX(-2.6)">
      <image href="assets/grottocenter-horizontal.svg" width="211" height="26"/>
      <text y="78" font-size="40" font-weight="700" letter-spacing="-1.2">Gouffre des Pins</text>
    </g>
    <g transform="translate(1415 335) skewY(-4.3) skewX(-2.6)">
      <text font-size="25" font-weight="700" fill="var(--brown)">Description</text>
      <g font-size="27" letter-spacing="-.5">
        <text y="36">Après la tyrolienne,</text>
        <text y="69" id="old" fill="var(--brown)">un cairn marque la suite.</text>
        <path id="strike" d="M-3 61L310 58" stroke="#9a140c" stroke-width="3.5" stroke-linecap="round"/>
        <g font-weight="700">
          <text y="104">le départ est sous</text>
          <text y="137" id="replacement">la coulée blanche.</text>
        </g>
      </g>
      <path id="caret" d="M0 114V140" stroke="var(--ink)" stroke-width="2.5"/>
    </g>
  </svg>
</div>`
const poster=clubPoster('cycle','D’une sortie à l’autre','Les notes des autres vous ont été utiles ?',
  'Complétez la fiche pour la prochaine équipe.',art)
  .replace('<footer class="poster-footer">',match=>match+addEntrance)
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
 const page=await browser.newPage({viewport:{width:1587,height:1122},deviceScaleFactor:1})
 await page.goto(new URL('../../package.json',import.meta.url).href)
 await page.setContent(`<!doctype html><html lang="fr"><head><meta charset="utf-8">
 <title>Grottocenter · D’une sortie à l’autre</title>
 <link rel="stylesheet" href="layout.css">
 <link rel="stylesheet" href="brand-guide/guide.css">
 <link rel="stylesheet" href="brand-guide/community.css">
 <style>
 :root{${colourVariables}}
 @page{size:420mm 297mm;margin:0}
 .journey { position:relative; height:736px }
 .journey .print,.journey .scene-overlay { width:100%;height:100%;position:absolute;inset:0;object-fit:fill }
 .journey .scene-overlay { overflow:visible; font-family:Noto; fill:var(--ink) }
 .club-cycle footer p { font-size:28px }
 .club-cycle footer b { font-size:35px }
 </style></head><body>${poster}</body></html>`)
 await page.evaluate(async()=>{
  await document.fonts.ready
  await Promise.all([...document.images].map(img=>img.decode()))
  const width = id=>document.getElementById(id).getComputedTextLength()
  document.getElementById('strike').setAttribute('d','M-3 61L'+(width('old')+3)+' 58')
  document.getElementById('caret').setAttribute('transform','translate('+(width('replacement')+4)+' 0)')
  if(!document.querySelector('.journey'))throw Error('Missing artwork')
 })
 await page.waitForLoadState('networkidle')
 await page.evaluate(checkPosterFooters)
 await page.screenshot({path:file('affiche.png')})
 await page.pdf({path:file('affiche.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true})
}finally{await browser.close()}
