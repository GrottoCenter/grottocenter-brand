import { lang, t, campaign } from './language.mjs'
import QRCode from 'qrcode'
import { palette } from './palette.mjs'
import { slogan, credit } from './identity.mjs'

const qr = await QRCode.toString('https://grottocenter.org/', {
  type: 'svg', errorCorrectionLevel:'Q', margin:4, color:{ dark:'#' + palette.ink }
})
const image = file => '<img class="art" alt="" src="assets/' + file + '">'
const primary = `<img class="primary" src="logo-options/banner-fr.svg" lang="${lang}" alt="Grottocenter — ${slogan}">`
const mark = `<div class="mark" lang="${lang}"><img src="assets/grottocenter.svg" alt="">
  <div><strong>Grottocenter</strong><small>${slogan}</small></div></div>`
const attribution = `<div class="credit" lang="${lang}">${credit}</div>`
const address = `<div class="address">grottocenter.org${attribution}</div>`
const dot = '<span class="spot">.</span>'

// Align the thread with the rope in the 1122 × 862 crop and the badge below.
const thread = `<svg class="thread" width="1122" height="155" viewBox="0 0 1122 155" aria-hidden="true">
  <path d="M568.8 0 C568.8 28 535 34 496 34 H201 C162 34 145 52 145 89 V143" fill="none" stroke="var(--orange)" stroke-width="4.6"/>
</svg>`
// EntityCreationIcon in grottocenter-front pairs the document SVG with Material AddCircle.
// The path is from @mui/icons-material 9.6.0. See visual-language/icon-notices.txt.
const addDocument = `<div class="document" aria-hidden="true">
  <img src="visual-language/bibliography.svg" alt="">
  <svg viewBox="0 0 24 24" fill="var(--orange)">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m5 11h-4v4h-2v-4H7v-2h4V7h2v4h4z"/>
  </svg>
</div>`

export function poster(plan = false) {
  return `<section class="poster${plan ? '' : ' contribution'}" lang="${lang}">
    <header class="row">${mark}</header>
    <h1>${campaign.title}${dot}</h1>
    ${plan ? '<img class="art plan" src="assets/survey.svg" alt="">' : image('descent-v2.png') + thread}
    <footer class="row">
      ${plan ? '' : addDocument}
      <div><p>${campaign.question}<br><b>${campaign.action}</b> ${campaign.where}</p>
      <a href="https://grottocenter.org/">grottocenter.org</a>${attribution}</div>
      <div class="qr">${qr}</div>
    </footer>
  </section>`
}

const frame = `<div class="frame" lang="${lang}">${primary}${image('descent-v2.png')}
  <div class="fall"></div>
  <div class="copy">
    <div class="tag"><div class="stroke"></div>${t("Tutoriel", "Tutorial")}</div>
    <h1>${t("Partager une<br>topographie", "Sharing a<br>cave survey")}${dot}</h1>
  </div>
  ${address}
</div>`
export const video = '<div class="video-wrap"><div class="video">' + frame + '</div></div>'

function board(n, title, content) {
  return `<section class="board"><header class="row">
    <span class="tag">Grottocenter &nbsp; / &nbsp; Wikicaves</span><span>${title}</span></header>
    ${content}
    <footer><span>Visual identity &nbsp; / &nbsp; First proposal for review</span><b>0${n} &nbsp; / &nbsp; 05</b></footer></section>`
}
const colours = [
  [palette.midnight,'Name and slogan','white'],
  [palette.ink,'Headings and text','white'], [palette.brown,'Secondary text and walls','white'],
  [palette.orange,'Rope and contribution','#212121'], [palette.blue,'Links and web addresses','white'],
  [palette.paper,'Paper field','var(--ink)']
]
const swatches = colours.map(([hex,role,text]) =>
  `<div style="background:#${hex};color:${text}"><b>#${hex}</b><small>${role}</small></div>`).join('')

export const guide = `
<section class="hero">
  ${primary}${image('descent-v2.png')}
  <div class="copy"><div class="tag">Visual identity &nbsp; / &nbsp; 01</div>
  <h1>From cave<br>to paper${dot}</h1></div>
  <div class="end">${attribution}<span>First proposal · 22 December 2026</span></div>
</section>
` + board(2, 'Identity', `
  <h2>The name and the slogan${dot}</h2>
  <div class="review">
    <div><div class="stamp" lang="${lang}">${primary}</div>
      <div class="spec"><h3>E &nbsp; Primary signature</h3>
      <p class="detail">Use E on covers and title frames. Allow 360 px or 75 mm in width. Leave half the symbol’s height clear on every side. Use the white version on dark backgrounds.</p></div>
      <div class="spec"><h3>When space runs out</h3>
      <p class="detail">Use C2 on content slides and A on shallow poster headers. Keep the Wikicaves credit separate, below the address on opening and closing slides.</p>${attribution}</div>
    </div>
    <div>
      <div class="swatches">${swatches}</div>
      <div class="spec"><h3>Two blues, two roles</h3>
      <p class="detail">Use midnight blue for the name and slogan. Use the emblem’s blue for addresses and underline links.</p></div>
      <div class="spec"><h3>Type for each setting</h3>
      <p class="detail">Pair Oswald Bold with Noto Sans. Use Arial Narrow and Arial for editable slide text.</p></div>
    </div>
  </div>`) + board(3, 'A3 poster study', `
  <div class="choices">
    <div><div class="miniposter">${poster()}</div><h3>A &nbsp; The descent</h3></div>
    <div><div class="miniposter">${poster(true)}</div><h3>B &nbsp; The survey</h3></div>
    <aside><div class="tag">Choice 01</div><h2>What leads?</h2>
      <h3>A &nbsp; Public events</h3>
      <p>Follow the orange rope to the “+” beside “Partagez votre travail”. It connects the descent to adding a survey.</p>
      <h3 style="margin-top:32px">B &nbsp; Club workshops</h3>
      <p>Red triangles mark stations. Dashes connect them. Fine orange lines show laser shots to the walls.</p>
      <div class="spec" style="margin-top:32px"><p><b>Recommendation</b><br>Use A to attract visitors and B to explain the task.</p></div>
    </aside>
  </div>`) + board(4,'Presentation', `
  <h2>From the invitation to the task${dot}</h2>
  <div style="display:grid;grid-template-columns:808px 1fr;gap:40px;margin-top:45px">
    <div>
      <div class="shot" style="width:800px;height:450px"><div style="transform:scale(.5);transform-origin:top left" class="frame">
        ${primary}${image('descent-v2.png')}<div class="copy" lang="${lang}"><div class="tag"><div class="stroke"></div>Atelier</div>
        <h1>Partagez<br>vos topos${dot}</h1></div>${address}
      </div></div>
      <p style="margin-top:16px;font-size:18px">Cover concept in Oswald. The PowerPoint file uses editable Office text.</p>
    </div>
    <div>
      <h3>01 &nbsp; Opening</h3><p class="detail">Keep the invitation short. Carry the print illustration across to the first slide.</p>
      <div class="spec" style="margin-top:25px"><h3>02 &nbsp; Explanation</h3>
      <p class="detail">Show a close-up of the survey with a brown caption. Keep the original legend when using a real cave plan.</p></div>
      <div class="spec"><h3>03 &nbsp; Closing</h3>
      <p class="detail">Underline the blue web address and pair it with a QR code pointing to the same destination. Repeat the full association credit.</p></div>
    </div>
  </div>`) + board(5,'Video title', `
    <h2>Give the title time to settle${dot}</h2>
    <div style="display:flex;gap:44px;margin-top:40px">
      <div>
        <div class="shot">${frame}</div>
        <p style="margin-top:17px;font-size:18px">1920 × 1080 &nbsp; / &nbsp; 25 fps &nbsp; / &nbsp; 5 seconds &nbsp; / &nbsp; silent</p>
      </div>
      <div><div class="tag">Choice 02</div>
        <h3 style="margin-top:24px">Motion or still?</h3>
        <p class="detail">An orange line traces the descent. The title appears once and stays still for four seconds.</p>
        <div class="spec" style="margin-top:32px"><h3>For tutorials</h3>
        <p class="detail">Use the short reveal for a series opener. Use the still frame for shorter clips or when the presenter starts immediately.</p></div>
        <div class="spec"><p class="detail">During the demonstration, leave the bottom of the screen clear for captions.</p></div>
      </div>
    </div>`)
