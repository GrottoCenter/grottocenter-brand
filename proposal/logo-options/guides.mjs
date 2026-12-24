import {lang, t, campaign, uses} from '../language.mjs'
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
.proof{display:grid;grid-template-columns:repeat(6,1fr);column-gap:30px;margin-top:17px}
.proof article{border-top:1px solid #bbc5c7;grid-column:span 2;height:182px;padding:16px 0}
.proof .row{margin:0;gap:6px;align-items:flex-start}
.proof h2{font-size:18px}
.proof span{font-size:14px}
.specimen{height:125px;display:grid;place-items:center}
.proof article:nth-child(-n+2){grid-column:span 3;height:260px}
.proof article:nth-child(-n+2) .specimen{height:195px}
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
  const gap = 500 * logos.find(l=>l.id==='primary').clear
  const examples = logos.map(l=>`<article>
    <div class="row"><h2>${uses[l.id]}</h2><span>${l.px} px &nbsp; / &nbsp; ${l.mm} mm</span></div>
    <div class="specimen"><img src="${l.file}.svg" style="width:${l.mm}mm" alt="Grottocenter"></div>
  </article>`).join('')
  return `<main>${header(t('Guide du logo','Logo guide')+' &nbsp; · &nbsp; 01 / 02')}
    <h1>${t(`Signature principale`, `Primary signature`)}</h1>
    <p>${t(`Utilisez cette signature sur les affiches et couvertures, en début et fin de présentation et dans les génériques. Gardez le slogan sur toute la largeur.`, `Use this signature on posters, covers, opening and closing slides, and video titles. Keep the slogan across the full width of the logo.`)}</p>
    <div class="row">
      <div class="diagram"><div class="boundary" style="padding:${gap}px">
        <img src="banner-fr.svg" width="500" alt="Grottocenter">
        <span class="measure x" style="height:${gap}px;width:48px">½ H</span>
        <span class="measure y" style="width:${gap}px;height:40px">½ H</span>
      </div></div>
      <div class="copy"><h2>${t(`Zone de protection`, `Clear space`)}</h2>
        <p>${t(`H est la hauteur du symbole tricolore, du sommet de l’arche au bas de la barre bleue. Laissez au moins ½ H tout autour du bloc, slogan compris.`, `H is the height of the tricolour symbol, from the top of the arch to the bottom of the blue bar. Leave at least ½ H on all four sides of the complete artwork, including the slogan.`)}</p>
        <p style="margin-top:10px">${t(`Réservez 22 px de chaque côté à 360 px de large, ou 4,6 mm à 75 mm. Gardez textes, photos, logos partenaires et bords de page hors du cadre pointillé.`, `At 360 px wide, allow 22 px on each side. At 75 mm, allow 4.6 mm. Keep text, page edges, photographs and partner marks outside the dashed line.`)}</p>
      </div>
    </div>
    <div class="modes">
      <article><div style="background:#edf1f0"><img src="variants/midnight/primary.svg" alt="Grottocenter"></div>
        <h2>${t(`Bleu nuit`, `Midnight blue`)}</h2><p>${t(`Sur fond clair, choisissez le bleu nuit pour une impression monochrome.`, `Use #${palette.midnight} on light backgrounds for a restrained one-colour treatment.`)}</p></article>
      <article><div style="outline:1px solid #d5dadb;outline-offset:-1px"><img src="variants/black/primary.svg" alt="Grottocenter"></div>
        <h2>${t(`Noir`, `Black`)}</h2><p>${t(`Utilisez le noir pour la photocopie. Vérifiez les détails sur une épreuve papier.`, `Use solid black for single-ink printing and photocopies. Check fine details on a physical proof.`)}</p></article>
      <article><div style="background:#${palette.midnight}"><img src="variants/white/primary.svg" alt="Grottocenter"></div>
        <h2>${t(`Blanc sur fond sombre`, `White on dark`)}</h2><p>${t(`Sur fond sombre uni, utilisez la version blanche. Sur une image chargée, utilisez le cartouche bleu nuit.`, `Use transparent white on a uniform dark field. On a busy image, use the supplied midnight panel.`)}</p></article>
    </div>
    <footer>${t(`La même marge s’applique à tous les formats. Elle est incluse dans les cartouches bleu nuit et l’avatar carré.`, `All layouts use the same clearance rule. The midnight panels and the square avatar already include this space.`)}</footer>
  </main>
  <main>${header(t('Guide du logo','Logo guide')+' &nbsp; · &nbsp; 02 / 02')}
    <h1>${t(`Largeurs minimales &nbsp; / &nbsp; Épreuve A4`, `Minimum widths &nbsp; / &nbsp; A4 print proof`)}</h1>
    <p>${t(`Les valeurs en pixels CSS s’appliquent à l’écran, celles en mm à la lecture sur papier. Agrandissez le logo pour la projection.`, `Screen sizes use CSS pixels. Print sizes apply at reading distance. Allow more room for signs and projections.`)}</p>
    <div class="proof">${examples}</div>
    <footer><p>${t(`Imprimez à 100 % en A4 paysage. Vérifiez la règle. Sauf pour l’avatar, ajoutez les marges aux largeurs indiquées. Si le slogan devient illisible, utilisez le logo horizontal ou vertical.`, `Print at 100% on A4 landscape. Check the ruler before judging the samples. Widths exclude clear space except for the avatar. If the slogan is hard to read, use the horizontal or stacked logo.`)}</p><div class="ruler">50 mm</div></footer>
  </main>`
}

const partners = `<main class="options">${header(t('Crédits et partenaires','Credits and partners'))}
  <h1>${t(`Qui prend la parole ?`, `Who is speaking?`)}</h1>
  <p>${t(`Conservez la signature intacte. Placez les mentions de l’association et des soutiens hors de la zone de protection.`, `Keep the project signature intact. Place the association and any supporting organisations outside its clear space.`)}</p>
  <div class="row"><div class="sample standard" lang="${lang}"><img src="banner-fr.svg" alt="Grottocenter">
    <aside>${t("Un projet de<br>l’association","A project of")}<b>Wikicaves</b></aside></div>
    <div class="copy"><h2>${t(`01 &nbsp; Crédit du projet`, `01 &nbsp; Project credit`)}</h2><p>${t(`En pied de page, centrez « Un projet de l’association Wikicaves » sous grottocenter.org. Sans pied de page, placez le crédit à côté de la signature principale, hors de sa zone de protection.`, `Centre “A Wikicaves project” below grottocenter.org in the footer. Without a footer, place the credit beside the primary signature, outside the clear space.`)}</p></div></div>
  <div class="row"><div class="sample support" lang="${lang}"><img src="variants/white/primary.svg" alt="Grottocenter">
    <aside><span>${credit}</span><span>${campaign.support}</span></aside></div>
    <div class="copy"><h2>${t(`02 &nbsp; Soutiens confirmés`, `02 &nbsp; Acknowledging support`)}</h2><p>${t(`En fin de présentation ou dans un rapport, utilisez cette formule si les deux organismes soutiennent le projet. Ne citez que les soutiens confirmés.`, `For a closing slide or project report. Use this credit when both organisations support the activity. For an event, list only its actual supporters.`)}</p></div></div>
  <div class="row"><div class="sample host" lang="${lang}"><div><b>${t("Association Wikicaves","Wikicaves Association")}</b><br>${t("Assemblée générale","General meeting")}</div>
    <aside>${t("Projet présenté","Featured project")}<img src="../assets/grottocenter-horizontal.svg" alt="Grottocenter"></aside></div>
    <div class="copy"><h2>${t(`03 &nbsp; Wikicaves en premier`, `03 &nbsp; Association first`)}</h2><p>${t(`Pour une invitation ou une réunion, mettez Wikicaves en tête. Utilisez le logo horizontal une seule fois pour identifier le projet.`, `For a Wikicaves invitation or meeting, lead with the association’s name. Use the horizontal logo once, as the project being presented.`)}</p></div></div>
  <footer>${t('Vérifiez les autorisations avant d’ajouter des logos. Voir la','Check permission before adding logos. See the')} <a href="https://grottocenter.org/">${t('page d’accueil de Grottocenter','Grottocenter homepage')}</a> ${t('et la','and the')} <a href="https://www.uisic.uis-speleo.org/wikicaves/index.html">${t('sous-commission UIS–WikiCaves','UIS–WikiCaves sub-commission')}</a>.</footer>
</main>`

export async function makeGuides(page,logos) {
  for (const [file,title,content] of [
    ['usage',t('Grottocenter · Logo et tailles minimales','Grottocenter · Logo use and minimum sizes'),usage(logos)],
    ['partner-options',t('Grottocenter · Crédits et partenaires','Grottocenter · Credits and partners'),partners]
  ]) {
    await page.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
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
