import {credit} from '../identity.mjs'
import {palette} from '../palette.mjs'

const css = `
@page{size:297mm 210mm;margin:0}
@font-face{font-family:Figtree;src:url(../node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Noto;src:url(../node_modules/@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2)}
*{box-sizing:border-box}
body{margin:0;color:#${palette.midnight};font:16px/1.42 Noto;print-color-adjust:exact;-webkit-print-color-adjust:exact}
main{width:1122px;height:793px;padding:36px 46px;break-after:page}
main:last-child{break-after:auto}
header,.row,footer{display:flex;align-items:center;justify-content:space-between}
header{font:700 15px Figtree;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid #bbc5c7;padding-bottom:15px}
header span:before{content:'';display:inline-block;background:#${palette.orange};width:43px;height:4px;margin:0 12px 3px 0}
h1,h2,p{margin:0}
h1{font:700 40px/1.1 Figtree;letter-spacing:-.03em;margin:19px 0 11px}
h2{font:700 21px/1.25 Figtree;margin-bottom:7px}
b{font-family:Figtree}
img{display:block}
a{color:#${palette.blue};text-underline-offset:2px}
.row{gap:32px;margin-top:27px}
.copy{flex:1}
.diagram{width:626px;height:225px;background:#${palette.paper};display:grid;place-items:center}
.boundary{outline:1.5px dashed #${palette.blue};position:relative}
.boundary img{outline:1px dotted #738994}
.measure{font:700 13px Figtree;position:absolute;color:#${palette.blue};display:grid;place-items:center}
.x{top:0;left:40%;border-inline:1px solid currentColor}
.y{left:0;top:50%;transform:translateY(-50%);border-block:1px solid currentColor}
.modes{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:28px}
.modes div{display:grid;place-items:center;height:122px;margin-bottom:12px}
.modes img{width:85%}
.modes p,footer{font-size:15px}
footer{margin-top:24px;padding-top:15px;border-top:1px solid #bbc5c7}
.proof{display:grid;grid-template-columns:repeat(2,1fr);column-gap:32px;margin-top:17px}
.proof article{border-top:1px solid #bbc5c7;height:146px;padding:9px 0}
.proof .row{margin:0;gap:6px;align-items:flex-start}
.proof h2{font-size:18px}
.proof span{font-size:14px}
.specimen{height:103px;display:grid;place-items:center}
.proof article:nth-child(3),.proof article:nth-child(4){height:232px}
.proof article:nth-child(3) .specimen,.proof article:nth-child(4) .specimen{height:190px}
.proof+footer{margin-top:0;gap:35px}
.ruler{width:50mm;border:1px solid currentColor;flex:none;border-top:none;text-align:center;padding:0 0 3px;font:700 14px Figtree}
.sample{width:632px;padding:20px 30px;background:#${palette.paper};display:flex;align-items:center;justify-content:space-between}
.options .row{gap:28px;margin-top:19px}
.options .copy p{font-size:15px}
.options .copy h2{margin-bottom:5px}
.standard{height:128px}
.standard img{width:362px}
.standard aside{font-size:14px;border-left:1px solid #9fa099;padding-left:24px}
.standard b{display:block;font-size:23px}
.support{height:182px;padding-top:26px;color:white;background:#${palette.midnight};align-items:flex-start;flex-direction:column}
.support img{width:372px}
.support aside{border-top:1px solid #ffffff55;display:flex;justify-content:space-between;width:100%;padding-top:12px;font-size:14px}
.host{height:134px;outline:1px solid #bbc5c7;outline-offset:-1px;background:white}
.host b{font-size:27px;line-height:1.3}
.host aside{border-left:1px solid #bbc5c7;padding-left:26px;font-size:14px}
.host img{width:186px;margin-top:10px}
.options footer{display:block;margin-top:20px}
`
const header = text => `<header><span>Grottocenter &nbsp; / &nbsp; Wikicaves</span>${text}</header>`
function usage(logos) {
  const gap = 500 * logos.find(l=>l.id==='E').clear
  const examples = logos.map(l=>`<article>
    <div class="row"><h2>${l.id} &nbsp; ${l.use}</h2><span>${l.px} px &nbsp; / &nbsp; ${l.mm} mm</span></div>
    <div class="specimen"><img src="${l.file}.svg" style="width:${l.mm}mm" alt="Grottocenter"></div>
  </article>`).join('')
  return `<main>${header('Logo guide &nbsp; · &nbsp; 01 / 02')}
    <h1>Primary signature &nbsp; / &nbsp; E</h1>
    <p>Use E on covers, opening and closing slides, and video titles. Keep the slogan across the full width of the logo.</p>
    <div class="row">
      <div class="diagram"><div class="boundary" style="padding:${gap}px">
        <img src="banner-fr.svg" width="500" alt="Grottocenter">
        <span class="measure x" style="height:${gap}px;width:48px">½ H</span>
        <span class="measure y" style="width:${gap}px;height:40px">½ H</span>
      </div></div>
      <div class="copy"><h2>Clear space</h2>
        <p>H is the height of the tricolour symbol, from the top of the arch to the bottom of the blue bar. Leave at least ½ H on all four sides of the complete artwork, including the slogan.</p>
        <p style="margin-top:10px">At 360 px wide, E needs 22 px on each side. At 75 mm, allow 4.6 mm. Keep text, page edges, photographs and partner marks outside the dashed line.</p>
      </div>
    </div>
    <div class="modes">
      <article><div style="background:#edf1f0"><img src="variants/midnight/E.svg" alt="Grottocenter"></div>
        <h2>Midnight blue</h2><p>Use #${palette.midnight} on light backgrounds for a restrained one-colour treatment.</p></article>
      <article><div style="outline:1px solid #d5dadb;outline-offset:-1px"><img src="variants/black/E.svg" alt="Grottocenter"></div>
        <h2>Black</h2><p>Use solid black for single-ink printing and photocopies. Check fine details on a physical proof.</p></article>
      <article><div style="background:#${palette.midnight}"><img src="variants/white/E.svg" alt="Grottocenter"></div>
        <h2>White on dark</h2><p>Use transparent white on a uniform dark field. On a busy image, use the supplied midnight panel.</p></article>
    </div>
    <footer>All layouts use the same clearance rule. The midnight panels and the square avatar already include this space.</footer>
  </main>
  <main>${header('Logo guide &nbsp; · &nbsp; 02 / 02')}
    <h1>Minimum widths &nbsp; / &nbsp; A4 print proof</h1>
    <p>Screen sizes use CSS pixels. Print sizes apply at reading distance. Allow more room for signs and projections.</p>
    <div class="proof">${examples}</div>
    <footer><p>Print at 100% on A4 landscape. Check the ruler before judging the samples. Widths exclude clear space except for F. Switch to C2 or D2 if the slogan is hard to read.</p><div class="ruler">50 mm</div></footer>
  </main>`
}

const partners = `<main class="options">${header('Proposals &nbsp; · &nbsp; Credits and partners')}
  <h1>Who is speaking?</h1>
  <p>Keep the project signature intact. Place the association and any supporting organisations outside its clear space.</p>
  <div class="row"><div class="sample standard" lang="fr"><img src="banner-fr.svg" alt="Grottocenter">
    <aside>Un projet de<br>l’association<b>Wikicaves</b></aside></div>
    <div class="copy"><h2>01 &nbsp; Project credit</h2><p>For posters and standalone graphics. Use E and a separate Wikicaves credit. Where a footer already carries that credit, keep it there and avoid repeating it.</p></div></div>
  <div class="row"><div class="sample support" lang="fr"><img src="variants/white/E.svg" alt="Grottocenter">
    <aside><span>${credit}</span><span>Avec le soutien de l’UIS et de la FSE</span></aside></div>
    <div class="copy"><h2>02 &nbsp; Acknowledging support</h2><p>For a closing slide or project report. Use this credit when both organisations support the activity. For an event, list only its actual supporters.</p></div></div>
  <div class="row"><div class="sample host" lang="fr"><div><b>Association Wikicaves</b><br>Assemblée générale</div>
    <aside>Projet présenté<img src="../assets/grottocenter-horizontal.svg" alt="Grottocenter"></aside></div>
    <div class="copy"><h2>03 &nbsp; Association first</h2><p>For a Wikicaves invitation or meeting. Lead with the association’s name. Use C2 once, as the project being presented.</p></div></div>
  <footer>These are layout proposals. Partner names are set as text. Use official partner artwork and its own clear space if the brief calls for logos. The <a href="https://grottocenter.org/">Grottocenter homepage</a> and the <a href="https://www.uisic.uis-speleo.org/wikicaves/index.html">UIS–WikiCaves sub-commission</a> describe the project relationships.</footer>
</main>`

export async function makeGuides(page,logos) {
  for (const [file,title,content] of [
    ['usage','Grottocenter · Logo use and minimum sizes',usage(logos)],
    ['partner-options','Grottocenter · Credit proposals',partners]
  ]) {
    await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8">
      <base href="${new URL('./',import.meta.url).href}"><title>${title}</title><style>${css}</style></head>
      <body>${content}</body></html>`)
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>img.decode()))
      for (const box of document.querySelectorAll('main')) {
        const bottom=box.querySelector('footer').getBoundingClientRect().bottom
        if (bottom > box.getBoundingClientRect().bottom-20 || box.scrollWidth>box.clientWidth)
          throw Error('Review guide layout near '+box.querySelector('h1').innerText+' at '+bottom)
      }
    })
    await page.pdf({path:file+'.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
    if(file==='partner-options') await page.locator('main').screenshot({path:file+'.png'})
  }
}
