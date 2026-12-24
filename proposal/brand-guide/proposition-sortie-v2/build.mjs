import {chromium} from 'playwright-core'
import {fileURLToPath} from 'node:url'
import {colourVariables} from '../../palette.mjs'
import {checkPosterFooters, addBadge} from '../../poster-footer.mjs'
import {clubPoster} from '../community.mjs'

const file = name=>fileURLToPath(new URL(name,import.meta.url))
const art = `<div class="journey">
  <img class="print" src="brand-guide/proposition-sortie-v2/marche.png" alt="Un binôme prépare sa sortie sur smartphone. Le fil orange sort de la fiche, suit les pas des deux spéléos dans la galerie et remonte vers le commentaire rédigé sur ordinateur.">
  <svg class="scene-overlay" viewBox="0 0 1838 856" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(411 516) skewX(-13)">
      <image href="assets/grottocenter-horizontal.svg" x="4" y="13" width="79" height="10"/>
      <path d="M5 33H82" stroke="var(--brown)" stroke-width="1"/>
      <image href="visual-language/entrance.svg" x="14" y="48" width="61" height="61"/>
      <text x="44" y="133" font-size="17" font-weight="700" text-anchor="middle">Gouffre</text>
      <text x="44" y="153" font-size="17" font-weight="700" text-anchor="middle">des Pins</text>
    </g>
    <g transform="translate(1342 485) skewX(2.5) rotate(-.35)">
      <image href="assets/grottocenter-horizontal.svg" width="219" height="27"/>
      <text x="0" y="64" font-size="26" font-weight="700">Gouffre des Pins</text>
      <path d="M0 79H259" stroke="var(--brown)" stroke-width="1.5"/>
      <path d="M0 79H89" stroke="var(--orange)" stroke-width="5"/>
      <text x="27" y="112" font-weight="700" font-size="21">Commentaires</text>
      <text x="27" y="142" font-size="19">14 juin. Le passage bas</text>
      <text x="27" y="168" font-size="19">était en eau.</text>
    </g>
    <!-- One stroke, from the threshold on the phone to the tip of the speech bubble. -->
    <path d="M454 610 C578 610 524 767 690 767 H1033 C1170 767 1194 720 1250 683"
          stroke="var(--orange)" stroke-width="7.5" stroke-linecap="round" fill="none"/>
    <g transform="translate(1246 578)">
      <path d="M9 0H82Q91 0 91 9V65Q91 74 82 74H34L0 108V9Q0 0 9 0Z" fill="var(--brown)" stroke="var(--paper)" stroke-linejoin="round" stroke-width="4"/>
      <path d="M17 20H51 M17 36H58 M17 52H46" stroke="var(--paper)" stroke-width="6"/>
    </g>
  </svg>
  <div class="reply" aria-hidden="true">${addBadge}</div>
</div>`
const poster=clubPoster('cycle','D’une sortie à l’autre','Les notes des autres vous ont été utiles ?',
  'Complétez la fiche pour la prochaine équipe.',art)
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
 .journey .reply { position:absolute; left:70.57%;top:65.56%;width:2.85% }
 .journey .reply svg { display:block; background:white;border-radius:50% }
 </style></head><body>${poster}</body></html>`)
 await page.evaluate(async()=>{
  await document.fonts.ready
  await Promise.all([...document.images].map(img=>img.decode()))
  if(!document.querySelector('.journey'))throw Error('Missing artwork')
 })
 await page.waitForLoadState('networkidle')
 await page.evaluate(checkPosterFooters)
 await page.screenshot({path:file('affiche.png')})
 await page.pdf({path:file('affiche.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true})
}finally{await browser.close()}
