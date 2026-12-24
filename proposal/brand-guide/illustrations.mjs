import { colourVariables } from '../palette.mjs'
import { t, lang } from '../language.mjs'

// The fields are an illustrated extract, localised and fictional, never a live record.
const labels = {
  prepare:t('Informations','Information'),
  update:t('Commentaires','Comments'),
  rigging:t('Équipement','Rigging')
}
function laptop(mode) {
  const reading=mode==='prepare'
  const [x,y,width,height]=reading?[509,316,699,402]:[521,514,441,254]
  const [title,line1,line2] = {
    prepare:t(['Description','Après la salle, deux galeries','s’ouvrent au pied du ressaut.'],['Description','Beyond the chamber, two passages','open at the foot of the drop.']),
    update:t(['Le carrefour','14 juin. La galerie de droite','était en eau.'],['At the junction','14 June. The passage on the','right was flooded.']),
    rigging:t(['Fiche d’équipement','Relevé du 14 juin','Fiche corrigée au retour'],['Rigging sheet','Field notes, 14 June','Updated after our trip'])
  }[mode]
  return `<div class="device">
    <img class="engraving" src="assets/community/${reading?'prepare':'update'}-v2.png" alt="">
    <svg viewBox="0 0 1774 887">
      <svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="0 0 700 402">
        <path fill="var(--brown)" d="M0 0H700V19H0Z"/>
        <text x="38" y="159" font-size="35" font-weight="700">${labels[mode]}</text>
        <path stroke="var(--brown)" stroke-width="2" d="M38 182H662"/>
        <path stroke="var(--orange)" stroke-width="9" d="M38 182H133"/>
        <text x="38" y="245" font-size="34" font-weight="700">${title}</text>
        <text x="38" y="299" font-size="32">${line1}</text>
        <text x="38" y="343" font-size="32">${line2}</text>
      </svg>
    </svg>
    <img class="name" src="assets/grottocenter-horizontal.svg" alt="" style="left:${(x+width*.054)/17.74}%;top:${(y+height*.105)/8.87}%;width:${width*.56/17.74}%">
  </div>`
}
const stages = t(['Consulter la fiche','Visiter la cavité','Laisser un commentaire'],
                 ['Check the cave page','Visit the cave','Leave a comment'])
const trip = `<div class="trip">
  <div class="frames">
    <div>${laptop('prepare')}</div>
    <div><img src="assets/community/visit-v2.png" alt=""></div>
    <div>${laptop('update')}</div>
  </div>
  <svg viewBox="0 0 2400 1113">
    <path d="M800 0V700M1600 0V700" stroke="var(--paper)" stroke-width="8"/>
    <path d="M487 561V709 Q487 785 563 785 H1708 Q1784 785 1784 709 V602" stroke="var(--orange)" stroke-width="12" fill="none"/>
    <g fill="var(--orange)">
      <circle cx="487" cy="561" r="16"/><circle cx="1200" cy="785" r="19"/><circle cx="1784" cy="602" r="16"/>
    </g>
    ${stages.map((s,i)=>`<g text-anchor="middle" transform="translate(${400+800*i} 905)">
      <text fill="var(--orange)" font-size="48" font-weight="700">0${i+1}</text>
      <text y="100" fill="var(--paper)" font-family="Oswald" font-weight="700" font-size="63">${s.toLocaleUpperCase(lang)}</text>
    </g>`).join('')}
  </svg>
</div>`

// Export finished language-specific compositions. The master drawings stay untouched.
export async function renderScenes(page,output) {
  await page.setViewportSize({width:2400,height:1113})
  await page.setContent(`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="layout.css">
    <style>
    :root { ${colourVariables} }
    .device,.trip { position:relative; width:1774px; height:887px }
    .engraving,svg,.name { position:absolute; top:0; left:0 }
    .engraving,svg { width:100%; height:100% }
    svg { fill:var(--ink); font-family:Noto }
    .trip { width:2400px; height:1113px; background:#271511 }
    .frames { display:flex }
    .frames > div { width:800px; height:700px; overflow:hidden }
    .frames .device,.frames img:not(.name) { width:1400px; height:700px }
    .frames > div:first-child .device { left:-190px }
    .frames > div:nth-child(2) img { margin-left:-245px }
    .frames > div:last-child .device { left:-380px }
    </style>
    ${Object.keys(labels).map(key=>`<div id="${key}">${laptop(key)}</div>`).join('')}
    ${trip}`)
  await page.evaluate(async()=>{
    await Promise.all([...document.images].map(img=>img.decode()))
    await document.fonts.ready
  })
  for(const key of [...Object.keys(labels),'cycle']) {
    await page.locator(key==='cycle'?'.trip':'#'+key+' .device').screenshot({path:output(`${key}-${lang}.png`)})
  }
  await page.setViewportSize({width:1123,height:794})
}
