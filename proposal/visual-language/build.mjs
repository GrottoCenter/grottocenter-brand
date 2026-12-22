import { fileURLToPath } from 'node:url'
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { colourVariables, surveyColours } from '../palette.mjs'
import { signatureVariables } from '../identity.mjs'
import { poster } from '../layout.mjs'
import survey from '../survey.mjs'
import { anchorCode, pitches, ropeLength, section } from './section.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
await writeFile('section.svg',section())
const icons = {entrance:'Cave entrance',massif:'Massif',caver:'Caver',bibliography:'Bibliography'}
const icon = (id, size) => `<img width="${size}" height="${size}" src="visual-language/${id}.svg" alt="">`
const compact = '<img class="compact" src="assets/grottocenter-horizontal.svg" alt="Grottocenter">'
const plan = `<div class="lesson" lang="fr">
  ${compact}
  <h1>Lire une topo<span class="spot">.</span></h1>
  <div class="legend">
    <p><svg viewBox="0 0 90 40"><path d="M45 4L62 34H28Z" stroke="#${surveyColours.station}" stroke-width="5" fill="white"/></svg>Station principale numérotée</p>
    <p><svg viewBox="0 0 90 40"><path d="M2 20H88" stroke="#${surveyColours.traverse}" stroke-width="6" stroke-dasharray="14 8"/></svg>Visée entre deux stations</p>
    <p><svg viewBox="0 0 90 40"><path d="M4 20L82 2M4 20H86M4 20L82 38" stroke="#${surveyColours.traverse}" stroke-width="2.5"/></svg>Visées d’habillage au télémètre</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>Plan fictif, sans échelle</figcaption></figure>
</div>`
const rigging = `<div class="lesson rigging" lang="fr">
  ${compact}
  <h1>Fiche d’équipement<span class="spot">.</span></h1>
  <table>
    <thead><tr><th>Puits</th><th>Corde</th><th>Amarrages</th><th>Cote au pied</th></tr></thead>
    <tbody>${pitches.map((p,i)=>`<tr>
      <th scope="row">P${p.height}</th><td>${i===0?'C'+ropeLength:'CP'}</td>
      <td>${anchorCode} → ${anchorCode} ↓${p.height}</td><td>−${p.bottom} m</td>
    </tr>`).join('')}</tbody>
  </table>
  <div class="key">
    <p><b>C${ropeLength}</b> Corde de ${ropeLength} m <b>CP</b> Corde précédente</p>
    <p><b>${anchorCode}</b> Deux spits <b>→</b> Main courante <b>↓</b> Descente en m</p>
  </div>
  <p class="warning">Données fictives · Ne pas utiliser sur le terrain.</p>
  <figure><img src="visual-language/section.svg" alt="Une seule corde relie les six paires de spits des puits P12, P8 et P15, de 0 à −35 m."><figcaption>Coupe développée · corde continue</figcaption></figure>
</div>`
const slide = `<div class="lesson" lang="fr">
  ${compact}
  <h1>Avant de publier<span class="spot">.</span></h1>
  <div class="checks">
    <p>${icon('entrance',64)}Quelle cavité ce plan décrit-il&nbsp;?</p>
    <p>${icon('caver',64)}Qui a fait le relevé et quand&nbsp;?</p>
    <p>${icon('bibliography',64)}Avez-vous l’accord pour le diffuser&nbsp;?</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>Plan fictif, sans échelle</figcaption></figure>
</div>`

function page(number,title,topic,body,note) {
  return `<article>
    <header class="row"><h2>${title}<span class="spot">.</span></h2><b>${topic}</b></header>
    ${body}
    <footer class="row"><span>${note}</span><b>Grottocenter &nbsp; / &nbsp; Visual language &nbsp; &nbsp; 0${number} / 04</b></footer>
  </article>`
}

const grid = count => `<div class="columns" aria-hidden="true">${'<i></i>'.repeat(count)}</div>`
const pair = guides => `<div class="pair ${guides?'guided':''}">
  <figure>
    <div class="print specimen">${poster()}${guides?grid(6):''}</div>
    <figcaption>${guides?'A3 &nbsp; / &nbsp; 6 columns · 17.5 mm side margins':'A3 poster &nbsp; / &nbsp; Public invitation'}</figcaption>
  </figure>
  <figure>
    <div class="wide specimen">${slide}${guides?grid(12):''}</div>
    ${guides ? `<figcaption>16:9 slide &nbsp; / &nbsp; 12 columns · 92 px side margins at 1600 × 900</figcaption>
    <p>Allow 24 px between columns. Questions span seven columns and the drawing spans five. Keep each icon beside its question.</p>`
    : `<figcaption>16:9 slide &nbsp; / &nbsp; Workshop checklist</figcaption>
      <p>The rope leads to the “+” beside “Partagez votre travail”. On the slide, orange dashes connect survey stations. Keep the two uses separate.</p>`}
  </figure>
</div>`

const boards = [
  page(1,'The orange thread of contribution','A3 &nbsp; / &nbsp; 16:9',pair(false),
    'Ask about the survey first. Then invite the reader to share it. Use the “+” only when adding something.'),
  page(2,'Where the text lines up','Layout &nbsp; / &nbsp; Spacing',pair(true),
    'A3 gutters measure 6.35 mm. Run the illustration to the edges and align the footer to the side margins.'),
  page(3,'Drawing the underground','Motifs &nbsp; / &nbsp; Icons',`
    <div class="samples">
      <figure><div class="slide-preview">${plan}</div>
        <figcaption>Plan &nbsp; / &nbsp; Reading the survey</figcaption>
        <p>Red triangles mark main stations. Dashes connect them. Fine lines show laser shots to the walls.</p></figure>
      <figure><div class="slide-preview">${rigging}</div>
        <figcaption>Section &nbsp; / &nbsp; Matching pitches to the rigging sheet</figcaption>
        <p>Follow the orange rope from P12 to P15. Each pair of rings matches a 2S entry. CP means the same rope continues.</p></figure>
    </div>
    <div class="pictograms">
      <div><h3>Grottocenter icons</h3><p>Use the site’s SVGs with their original colours. Pair each with a short label.</p></div>
      ${Object.entries(icons).map(([id,label])=>`<figure>${icon(id,80)}<figcaption>${label}</figcaption></figure>`).join('')}
    </div>`,'Use icons for communication. Keep the technical symbols on the survey.'),
  page(4,'Framing the descent','Images &nbsp; / &nbsp; Motion',`
    <div class="story">
      <img src="assets/descent-v2.png" alt="Illustrated shaft with an orange rope and a caver">
      <div>
        <h3>Drawings and diagrams</h3>
        <p>Keep the rope, caver and headlamp beam in the crop. Place type on a separate field. AI imagery must be illustrative. Never use photorealistic AI imagery.</p>
        <h3>Documentary photography</h3>
        <p>Use a real photograph with permission and a credit. Keep the subject in context. Check visible faces, location clues and the caption before publication.</p>
      </div>
    </div>
    <div class="sequence">
      ${['0 s &nbsp; / &nbsp; Show the image','0.4 s &nbsp; / &nbsp; Reveal the title','1–5 s &nbsp; / &nbsp; Hold for reading'].map((label,i)=>`<figure>
        <img data-time="${[0,.4,1][i]}" alt="Opening frame at ${[0,.4,1][i]} seconds"><figcaption>${label}</figcaption></figure>`).join('')}
    </div>`,'Use the still title for reduced motion or immediate narration. Reserve space for captions during the demo.')
]

const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  const view = await browser.newPage({viewport:{width:1440,height:900}})
  await view.goto(new URL('../package.json',import.meta.url).href)
  await view.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <base href="${new URL('../',import.meta.url).href}">
    <title>Grottocenter · Visual language · Step 6</title>
    <link rel="stylesheet" href="layout.css"><link rel="stylesheet" href="visual-language/proof.css">
    <style>:root{${colourVariables}${signatureVariables}}</style></head><body>${boards.join('')}</body></html>`)
  await view.evaluate(async source=>{
    const video = document.createElement('video')
    video.muted = true
    await new Promise((resolve,reject)=>{
      video.onloadeddata = resolve
      video.onerror = ()=>reject(Error('Cannot decode opening.mp4. Use a browser with H.264 support.'))
      video.src = source
    })
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d',{willReadFrequently:true})
    canvas.width = 832
    canvas.height = 468
    for (const img of document.querySelectorAll('img[data-time]')) {
      const t = Number(img.dataset.time)
      // Seek explicitly, even at zero. The first decoded frame may not yet be painted.
      await new Promise(resolve=>{video.onseeked=resolve;video.currentTime=t})
      ctx.clearRect(0,0,832,468)
      ctx.drawImage(video,0,0,832,468)
      if (!ctx.getImageData(416,234,1,1).data[3]) throw Error('Empty frame at '+t)
      img.src = canvas.toDataURL()
    }
    await Promise.all([...document.images].map(img=>img.decode()))
    await document.fonts.ready
    for (const name of ['Oswald','Noto','Figtree']) {
      if (!document.fonts.check('700 36px '+name)) throw Error('Missing font '+name)
    }
    for (const sheet of document.querySelectorAll('article')) {
      const bounds = node=>node.getBoundingClientRect()
      const footer = bounds(sheet.querySelector(':scope > footer'))
      if (sheet.scrollWidth>sheet.clientWidth+1 || footer.bottom>bounds(sheet).bottom ||
          bounds(sheet.querySelector(':scope > footer').previousElementSibling).bottom>footer.top-12)
        throw Error('Overflow in '+sheet.querySelector('h2').textContent+' width '+sheet.scrollWidth+
          ', space before footer '+(footer.top-bounds(sheet.querySelector(':scope > footer').previousElementSibling).bottom))
    }
  }, 'data:video/mp4;base64,'+await readFile('../opening.mp4','base64'))
  await view.pdf({path:'proof.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
  await view.locator('article').first().screenshot({path:'comparison.png'})
  await view.addStyleTag({content:'@page{size:1600px 900px} body>.lesson{transform:none;break-after:page}'})
  await view.evaluate(async html=>{
    document.title = 'Grottocenter · Atelier de topographie'
    document.documentElement.lang = 'fr'
    document.body.innerHTML = html
    await Promise.all([...document.images].map(img=>img.decode()))
    await document.fonts.ready
    for (const row of document.querySelectorAll('.checks p')) {
      const range = document.createRange()
      range.selectNodeContents(row.lastChild)
      if (range.getClientRects().length!==1) throw Error('Check line breaks in '+row.textContent)
    }
  },plan+rigging+slide)
  await view.pdf({path:'workshop.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
  await view.setViewportSize({width:1600,height:900})
  await view.locator('.rigging').screenshot({path:'rigging.png'})
} finally {
  await browser.close()
}
