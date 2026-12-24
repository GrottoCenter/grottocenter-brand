import {chromium} from 'playwright-core'
import {fileURLToPath} from 'node:url'
import {colourVariables} from '../../palette.mjs'
import {checkPosterFooters, addBadge} from '../../poster-footer.mjs'
import {clubPoster} from '../community.mjs'

const file = name=>fileURLToPath(new URL(name,import.meta.url))
const art = `<div class="journey">
  <img class="print" src="brand-guide/proposition-sortie/sortie.png" alt="Avant la sortie, le binôme consulte Grottocenter sur un téléphone au pied des falaises. Le fil orange devient la corde du puits et rejoint le commentaire rédigé au retour sur l’ordinateur.">
  <svg class="scene-overlay" viewBox="0 0 1839 855" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(434 472) skewX(-1.65)">
      <image href="assets/grottocenter-horizontal.svg" x="2" y="4" width="77" height="10"/>
      <path d="M3 21H78" stroke="var(--brown)" stroke-width="1"/>
      <text x="5" y="40" font-weight="700" font-size="15">Gouffre</text>
      <text x="5" y="56" font-weight="700" font-size="15">des Pins</text>
      <image href="visual-language/entrance.svg" x="18" y="66" width="44" height="44"/>
      <path d="M6 117H74" stroke="var(--brown)" stroke-width="1"/>
      <text x="40" y="135" text-anchor="middle" font-weight="700" font-size="13">Approche</text>
      <text x="40" y="156" text-anchor="middle" font-size="17">25 min</text>
    </g>
    <g transform="translate(1283 393)">
      <image href="assets/grottocenter-horizontal.svg" width="203" height="25"/>
      <text x="0" y="58" font-size="23" font-weight="700">Gouffre des Pins</text>
      <path d="M0 70H270" stroke="var(--brown)" stroke-width="1.5"/>
      <path d="M0 70H78" stroke="var(--orange)" stroke-width="5"/>
      <text x="0" y="97" font-weight="700" font-size="18">Commentaires</text>
      <text x="0" y="124" font-size="17">14 juin. Au pied du puits,</text>
      <text x="0" y="147" font-size="17">le passage bas était en eau.</text>
    </g>
    <g stroke="var(--orange)" fill="none" stroke-width="5.2" stroke-linecap="round">
      <!-- The phone, the head of the pitch and the descender. -->
      <path d="M492 558 C558 549 573 497 518 446 S432 388 499 352 C562 318 506 295 459 272 S394 233 448 189 C487 157 443 133 443 82 V5 Q443 -27 475 -27 H931 Q963.5 -27 963.5 5 V402"/>
      <circle cx="492" cy="558" r="6" fill="var(--orange)"/>
      <!-- The lower strand clears the desk and connects to the comment. -->
      <path d="M960 474 L960.5 853 Q960.5 882 990 882 H1050 Q1080 882 1080 852 C1080 743 1146 709 1114 640 S1115 541 1166 490"/>
    </g>
    <g transform="translate(1160 399)">
      <path d="M9 0H82Q91 0 91 9V63Q91 72 82 72H32L0 101V9Q0 0 9 0Z" fill="var(--brown)" stroke="var(--paper)" stroke-linejoin="round" stroke-width="4"/>
      <path d="M17 19H49 M17 35H58 M17 51H46" stroke="var(--paper)" stroke-width="6"/>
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
 .journey .reply { position:absolute; left:66.04%;top:43.98%;width:2.85% }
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
