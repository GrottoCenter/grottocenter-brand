import {lang, t, view as terms} from '../language.mjs'
import { fileURLToPath } from 'node:url'
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { colourVariables } from '../palette.mjs'
import { signatureVariables } from '../identity.mjs'
import { poster } from '../layout.mjs'
import { icons, icon, plan, rigging, slide } from './lessons.mjs'
import { section } from './section.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
await writeFile('section.svg',section())

function page(number,title,topic,body,note) {
  return `<article>
    <header class="row"><h2>${title}<span class="spot">.</span></h2><b>${topic}</b></header>
    ${body}
    <footer class="row"><span>${note}</span><b>Grottocenter &nbsp; / &nbsp; ${t("Langage visuel", "Visual language")} &nbsp; &nbsp; 0${number} / 04</b></footer>
  </article>`
}

const grid = count => `<div class="columns" aria-hidden="true">${'<i></i>'.repeat(count)}</div>`
const pair = guides => `<div class="pair ${guides?'guided':''}">
  <figure>
    <div class="print specimen">${poster()}${guides?grid(6):''}</div>
    <figcaption>${guides?t('A3 &nbsp; / &nbsp; 6 colonnes · marges de 17,5 mm','A3 &nbsp; / &nbsp; 6 columns · 17.5 mm side margins'):t('Affiche A3 &nbsp; / &nbsp; Grand public','A3 poster &nbsp; / &nbsp; Public invitation')}</figcaption>
  </figure>
  <figure>
    <div class="wide specimen">${slide}${guides?grid(12):''}</div>
    ${guides ? `<figcaption>${t("Diapo 16:9 &nbsp; / &nbsp; 12 colonnes · marges de 92 px à 1 600 × 900", "16:9 slide &nbsp; / &nbsp; 12 columns · 92 px side margins at 1600 × 900")}</figcaption>
    <p>${t("Laissez 24 px entre les colonnes. Les questions occupent sept colonnes et le dessin cinq. Placez les icônes à côté des questions.", "Allow 24 px between columns. Questions span seven columns and the drawing spans five. Keep each icon beside its question.")}</p>`
    : `<figcaption>${t("Diapo 16:9 &nbsp; / &nbsp; Vérifications en atelier", "16:9 slide &nbsp; / &nbsp; Workshop checklist")}</figcaption>
      <p>${t("La corde rejoint le « + » de « Partagez votre travail ». Sur la diapo, les tirets orange relient les stations. Distinguez ces deux usages.", "The rope leads to the “+” beside “Share your work”. On the slide, orange dashes connect survey stations. Keep the two uses separate.")}</p>`}
  </figure>
</div>`

const boards = [
  page(1,t('Le fil orange de la contribution','The orange thread of contribution'),'A3 &nbsp; / &nbsp; 16:9',pair(false),
    t('Posez la question avant d’inviter au partage. Réservez le « + » à un ajout.','Ask about the survey first. Then invite the reader to share it. Use the “+” only when adding something.')),
  page(2,t('Les alignements','Where the text lines up'),t('Grille &nbsp; / &nbsp; Marges','Layout &nbsp; / &nbsp; Spacing'),pair(true),
    t('Sur l’A3, les gouttières mesurent 6,35 mm. L’image va jusqu’aux bords. Alignez le pied sur les marges.','A3 gutters measure 6.35 mm. Run the illustration to the edges and align the footer to the side margins.')),
  page(3,t('Dessiner le monde souterrain','Drawing the underground'),t('Dessin &nbsp; / &nbsp; Pictogrammes','Motifs &nbsp; / &nbsp; Icons'),`
    <div class="samples">
      <figure><div class="slide-preview">${plan}</div>
        <figcaption>${terms.plan} &nbsp; / &nbsp; ${t("Lire la topo","Reading the survey")}</figcaption>
        <p>${t("Les triangles rouges signalent les stations. Les tirets les relient. Les traits fins sont les visées vers les parois.", "Red triangles mark main stations. Dashes connect them. Fine lines show laser shots to the walls.")}</p></figure>
      <figure><div class="slide-preview">${rigging}</div>
        <figcaption>${terms.extended} &nbsp; / &nbsp; ${t("Puits et amarrages","Pitches and anchors")}</figcaption>
        <p>${t("Suivez la corde orange du P12 au P15. Chaque paire d’anneaux correspond à 2S. CP indique la continuité de la corde.", "Follow the orange rope from P12 to P15. Each pair of rings matches a 2S entry. CP means the same rope continues.")}</p></figure>
    </div>
    <div class="pictograms">
      <div><h3>${t("Pictogrammes Grottocenter", "Grottocenter icons")}</h3><p>${t("Gardez les couleurs des SVG du site et ajoutez un libellé court.", "Use the site’s SVGs with their original colours. Pair each with a short label.")}</p></div>
      ${Object.entries(icons).map(([id,label])=>`<figure>${icon(id,80)}<figcaption>${label}</figcaption></figure>`).join('')}
    </div>`,t('Gardez les pictogrammes de communication en dehors des dessins techniques.','Use icons for communication. Keep the technical symbols on the survey.')),
  page(4,t('Cadrer la descente','Framing the descent'),t('Images &nbsp; / &nbsp; Animation','Images &nbsp; / &nbsp; Motion'),`
    <div class="story">
      <img src="assets/descent-v2.png" alt="${t("Un spéléologue sur une corde orange", "Illustrated shaft with an orange rope and a caver")}">
      <div>
        <h3>${t("Dessins et schémas", "Drawings and diagrams")}</h3>
        <p>${t("Gardez la corde, le spéléologue et le faisceau dans le cadre. Isolez le texte. Seuls les dessins et schémas illustratifs sont permis pour l’IA. Aucun photoréalisme.", "Keep the rope, caver and headlamp beam in the crop. Place type on a separate field. AI imagery must be illustrative. Never use photorealistic AI imagery.")}</p>
        <h3>${t("Photographie documentaire", "Documentary photography")}</h3>
        <p>${t("Utilisez une photo réelle, autorisée et créditée. Montrez le contexte. Vérifiez les visages, les indices de localisation et la légende.", "Use a real photograph with permission and a credit. Keep the subject in context. Check visible faces, location clues and the caption before publication.")}</p>
      </div>
    </div>
    <div class="sequence">
      ${[t('0 s &nbsp; / &nbsp; Image initiale','0 s &nbsp; / &nbsp; Show the image'),t('0,4 s &nbsp; / &nbsp; Apparition du titre','0.4 s &nbsp; / &nbsp; Reveal the title'),t('1–5 s &nbsp; / &nbsp; Temps de lecture','1–5 s &nbsp; / &nbsp; Hold for reading')].map((label,i)=>`<figure>
        <img data-time="${[0,.4,1][i]}" alt="${t("Générique à","Opening at")} ${[0,.4,1][i]} s"><figcaption>${label}</figcaption></figure>`).join('')}
    </div>`,t('Utilisez le titre fixe pour limiter les mouvements ou parler dès le début. Prévoyez les sous-titres.','Use the still title for reduced motion or immediate narration. Reserve space for captions during the demo.'))
]

const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
  const view = await browser.newPage({viewport:{width:1440,height:900}})
  await view.goto(new URL('../package.json',import.meta.url).href)
  await view.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
    <base href="${new URL('../',import.meta.url).href}">
    <title>Grottocenter · ${t("Langage visuel · Étape 6", "Visual language · Step 6")}</title>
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
  await view.evaluate(async ({html,lang})=>{
    document.title = lang==='fr'?'Grottocenter · Atelier de topographie':'Grottocenter · Cave survey workshop'
    document.documentElement.lang = lang
    document.body.innerHTML = html
    await Promise.all([...document.images].map(img=>img.decode()))
    await document.fonts.ready
    for (const row of document.querySelectorAll('.checks p')) {
      const range = document.createRange()
      range.selectNodeContents(row.lastChild)
      if (range.getClientRects().length!==1) throw Error('Check line breaks in '+row.textContent)
    }
  },{html:plan+rigging+slide,lang})
  await view.pdf({path:'workshop.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
  await view.setViewportSize({width:1600,height:900})
  await view.locator('.rigging').screenshot({path:'rigging.png'})
} finally {
  await browser.close()
}
