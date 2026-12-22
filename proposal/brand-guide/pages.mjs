import { logos } from '../logo-options/variants.mjs'
import { credit, slogan } from '../identity.mjs'
import { palette, surveyColours } from '../palette.mjs'
import { poster } from '../layout.mjs'
import { icons, icon, slide, rigging } from '../visual-language/lessons.mjs'

const source = 'https://github.com/GrottoCenter/grottocenter-brand'
const commons = 'https://commons.wikimedia.org/wiki/File:Logo_Grottocenter_vectoriel.svg'
const cc = 'https://creativecommons.org/licenses/by-sa/4.0/'
const site = 'https://grottocenter.org/'
const num = n => String(n).padStart(2,'0')
const dot = '<span class="spot">.</span>'
const image = (path, alt) => `<img src="${path}" alt="${alt}">`
const logo = (id, mode) => {
  const name = mode ? `variants/${mode}/${id}` : logos.find(l => l.id===id).file
  return image(`logo-options/${name}.svg`, id==='F' ? 'Grottocenter emblem' :
    ['A','E','B2'].includes(id) ? `Grottocenter — ${slogan}` : 'Grottocenter')
}
const descent = image('assets/descent-v2.png','Illustration of a caver descending a shaft on an orange rope')
const note = (title, text) => `<div class="note"><h3>${title}</h3><p>${text}</p></div>`
const sheet = (name, body) => `<div class="sheet ${name}">${body}</div>`
const pages = []
function add(topic, title, body) {
  pages.push({topic, title, body})
}

add('Identity','The primary signature',`
  <div class="identity">
    <div>
      <div class="construction">
        <div class="safe">${logo('E')}<span>½ H</span><i>H</i></div>
      </div>
      <p class="caption">E &nbsp; / &nbsp; The dashed outline marks the minimum clear space. H is the height of the emblem, from the top of the arch to the bottom of the blue bar.</p>
    </div>
    <div class="notes">
      ${note('Start with E','Use the full signature on covers, opening and closing slides and video titles. Keep the French slogan with the name.')}
      ${note('Allow half an H','Leave at least ½ H on every side of the complete signature, including the slogan. Keep type, images, partner marks and page edges outside this space.')}
      ${note('Scale as one piece','Use the supplied artwork. The gap between the emblem and the G is ¼ H. Preserve the proportions, colours and spacing.')}
    </div>
  </div>
  <div class="stripe"><b>At minimum size</b><span>360 px + 22 px on each side = 404 px</span><span>75 mm + 4.6 mm on each side = 84.2 mm</span></div>`)

const uses = {
  E:'Covers, openings and closing slides',
  A:'Shallow poster headers',
  B2:'Centred covers with the slogan',
  C2:'Content slides, navigation and partner lists',
  D2:'Narrow columns and square layouts',
  F:'Profile pictures and circular crops'
}
add('Identity','Which logo fits?',`
  <div class="catalogue">
    ${logos.map(l=>`<div class="option">
      <div class="sample logo-${l.id}">${logo(l.id)}</div>
      <div><h3>${l.id} &nbsp;·&nbsp; ${l.use}</h3><p>${uses[l.id]}</p>
      <b>${l.px} px &nbsp; / &nbsp; ${l.mm} mm</b></div></div>`).join('')}
  </div>
  <div class="duo small">
    ${note('Minimum artwork widths','Add clear space to these widths. F already includes it. Check the result at reading distance and enlarge it for projection or signage.')}
    ${note('When the slogan is hard to read','Switch from E or A to C2, or from B2 to D2. Print page 2 of logo-options/usage.pdf at 100% and check its 50 mm ruler.')}
  </div>`)

add('Identity','Backgrounds and artwork',`
  <div class="modes">
    <div><div class="artwell light">${logo('E')}</div>${note('Full colour','Use the original emblem and midnight lettering on white or ivory. Keep all three emblem colours intact.')}</div>
    <div><div class="artwell split">${logo('C2','midnight')}${logo('C2','black')}</div>${note('One ink','Choose midnight blue for a single-colour layout or solid black for a photocopy. Check the fine details on paper.')}</div>
    <div><div class="artwell dark">${logo('E','white')}</div>${note('White on dark','Use the transparent white version on a uniform dark field. Allow the same clear space as for full colour.')}</div>
    <div><div class="artwell texture">${descent}${logo('E','on-midnight')}</div>${note('On a busy image','Use the supplied midnight panel. Its built-in margin protects the lettering against texture and changes in tone.')}</div>
  </div>
  <p class="footnote"><b>File choice</b> &nbsp; Use SVG for sharp edges at any size. The PNG alternatives are 2,400 px wide, or 1,024 px for F.</p>`)

add('Identity','Wikicaves and partners',`
  <div class="roles">
    <div class="byline" lang="fr">${logo('E')}<div>Un projet de<br>l’association<strong>Wikicaves</strong></div></div>
    ${note('Project credit','Use “Un projet de l’association Wikicaves” in the footer by default. On a graphic without a footer, place it beside E, outside the clear space.')}
    <div class="byline dark" lang="fr">${logo('E','white')}<div>${credit}<strong>Avec le soutien de l’UIS et de la FSE</strong></div></div>
    ${note('Confirmed support','Use this example on a closing slide or in a report only when both organisations support the activity. Name the actual supporters of each event.')}
    <div class="byline host" lang="fr"><div><strong>Association Wikicaves</strong>Assemblée générale</div><div>Projet présenté${logo('C2')}</div></div>
    ${note('Association first','Lead with Wikicaves for association meetings and invitations. Use C2 once to identify Grottocenter as the project being presented.')}
  </div>
  <p class="footnote">These examples use names in plain text. Check permission and spacing before adding a partner logo.</p>`)

const inks = [
  ['midnight','Midnight blue','Name and slogan'],
  ['ink','Ink','Headlines, body text and QR codes'],
  ['brown','Brown','Captions, walls and secondary text'],
  ['orange','Orange','Rope, contribution badge and motion'],
  ['blue','Blue','Underlined links and web addresses'],
  ['paper','Paper','Light fields behind text and artwork']
]
add('Colour and type','Colour by function',`
  <div class="colour-page">
    <div class="inks">${inks.map(([key,label,role])=>`<div class="${key}" style="background:var(--${key})">
      <h3>${label}</h3><b>#${palette[key]}</b><span>${role}</span></div>`).join('')}</div>
    <div class="notes">
      ${note('Keep the two blues distinct',`The signature uses midnight blue. For a link such as <a href="${site}">grottocenter.org</a>, use the blue of the emblem’s lower bar on a light field.`)}
      ${note('Use orange sparingly','Pair the orange accent with a word or symbol. Set small lettering in ink on paper. Use charcoal #212121 for words on bright orange.')}
      ${note('Contrast on paper','Ink on ivory measures 12.82∶1, link blue 5.87∶1 and bright orange 2.51∶1. For fine survey lines on white, use deep orange #E65100 and distinguish line styles.')}
    </div>
  </div>`)
add('Colour and type','Typography in use',`
  <div class="specimens">
    <div class="live" lang="fr">Grottocenter</div>
    ${note('Figtree Bold · 700','Use the supplied logo wherever possible. For the live name, set tracking to −0.02 em and use midnight blue. The slogan uses Noto Sans Regular.')}
    <div class="headline" lang="fr">Partagez vos topos${dot}</div>
    ${note('Oswald Bold · 700','Use short, uppercase headlines. Give the invitation one line on the A3 poster. An orange full stop can punctuate the heading.')}
    <div class="bodytype" lang="fr">Vous avez topographié une grotte ?<br><b>Partagez votre travail</b><br>dans la fiche cavité.</div>
    ${note('Noto Sans · 400 and 700','Use sentence case for questions, captions and instructions. Set the action in bold. Keep the wording clear when printed in greyscale.')}
    <div class="office" lang="fr"><b>Avant de publier</b><br>Qui a fait le relevé et quand ?</div>
    ${note('Editable presentations','Use Arial Narrow for titles and Arial for body text. Insert the signature as one image with alt text. Check font substitution before projecting.')}
  </div>`)

add('Campaign','The orange thread of contribution',`
  <div class="thread-page">
    ${sheet('detail-crop',poster())}
    <div class="notes">
      ${note('Start underground','The rope gives the eye a route through the shaft. Continue it onto the page when it leads naturally to an action.')}
      ${note('Ask, then invite','Ask readers if they have surveyed a cave. Invite them to share their work. The line turns above the question and meets the “+” beside “Partagez votre travail”.')}
      ${note('Match the site','Use “+” for a new document and the link badge to associate an existing one. Keep the line clear of text and the QR code.')}
      ${note('Let the drawing speak','On a technical plan, let the legend define the orange marks. Keep the promotional line outside the drawing.')}
    </div>
  </div>`)

add('Campaign','Two A3 posters',`
  <div class="posters">
    ${sheet('mini',poster())}
    ${sheet('mini',poster(true))}
    <div class="notes">
      ${note('Public events','Use the descent to draw attention to the invitation. Align the icon and project credit with the left margin. Set the address beside the QR code.')}
      ${note('Club workshops','Lead with the survey when the audience is learning to read a plan. The address sits above the credit.')}
      ${note('Six columns','Use A in the shallow header. Allow 17.5 mm side margins and 6.35 mm gutters. Run the image to both edges.')}
      ${note('At full size','Set the heading at about 88 pt and the body at 25 pt. Keep the credit at 18 pt. Check the QR code on the print.')}
    </div>
  </div>`)

add('Campaign','A workshop slide',`
  <div class="workshop">
    ${sheet('checklist',slide)}
    <div class="notes">
      ${note('Twelve columns','On a 1600 × 900 canvas, use 92 px side margins and 24 px gutters. Give the questions seven columns and the drawing five.')}
      ${note('Keep the text short','Place C2 and the plan 72 px from the top. Set questions at 40 px and leave 32 px after each 64 px icon. Split a long translation across slides if needed.')}
    </div>
  </div>
  <div class="symbols">
    <div><h3>Site icons</h3><p>Keep the original colours and brown backgrounds. Pair each SVG with a label outside the survey.</p></div>
    ${Object.entries(icons).map(([id,label])=>`<div>${icon(id,66)}<b>${label}</b></div>`).join('')}
  </div>`)

const legend = [
  [`<path d="M37 5L53 33H21Z" stroke="#${surveyColours.station}" stroke-width="4" fill="white"/>`,'Survey station','An open red triangle and number identify a main station. Leave a white gap around the symbol.'],
  [`<path d="M3 19H71" stroke="#${surveyColours.traverse}" stroke-width="6" stroke-dasharray="12 6"/>`,'Survey leg','Heavy orange dashes connect consecutive stations. Follow them to trace the traverse.'],
  [`<path d="M2 19L70 3M2 19H71M2 19L70 36" stroke="#${surveyColours.traverse}" stroke-width="2" fill="none"/>`,'Laser splay','A fine line runs from a station to the first wall in that direction. Its endpoint records a wall detail.']
]
add('Technical drawings','Reading a cave plan',`
  <div class="plan-page">
    <div>
      <p class="lead">Keep a key beside the drawing. Use weight, shape and line style so that readers can still follow the plan without colour.</p>
      ${legend.map(([mark,title,text])=>`<div class="key-row"><svg viewBox="0 0 74 38" aria-hidden="true">${mark}</svg>${note(title,text)}</div>`).join('')}
      <p class="caption">The station symbol follows the <a href="https://www.carto.net/neumann/caving/cave-symbols/uis_signatures_french.pdf#page=1">UIS symbol list</a>. The orange lines and numbering belong to this fictional example. Preserve the symbols, legend, scale, credits and licence of a real survey.</p>
    </div>
    <div>${image('assets/survey.svg','Fictional cave plan with ten numbered stations, dashed legs and fine wall measurements')}<p class="caption" lang="fr">Plan fictif, sans échelle &nbsp; · &nbsp; Stations 1.0 à 1.9</p></div>
  </div>`)

add('Technical drawings','Reading a rigging sheet',`
  <div class="rig-page">
    ${sheet('rig-example',rigging)}
    <div class="notes">
      ${note('One continuous rope','C75 introduces a 75 m rope. CP means the preceding rope continues. Follow the orange line through P12, P8 and P15.')}
      ${note('Read across a row','Each 2S matches a pair of rings in the section. The right arrow marks a traverse handline. The down arrow gives the drop in metres.')}
      ${note('Depth and drop','At P8, ↓8 indicates the second drop. The level at its foot is −20 m relative to the starting point. The final level is −35 m.')}
    </div>
  </div>
  <p class="footnote"><b>Fictional teaching example.</b> Use this layout to explain how the sheet and section correspond. Never use these data for field rigging.</p>`)

add('Images and motion','Showing the underground',`
  <div class="media">
    <div>${descent}${note('Illustrations','Use a drawing for a fictional scene. Keep the rope, caver and headlamp beam together when cropping. Place type on a separate field.')}
      ${note('AI imagery','Only illustrative drawings and diagrams are permitted. Never use photorealistic AI imagery, including backgrounds, thumbnails and video frames.')}</div>
    <div>${image('title.png','Tutorial title frame with the Grottocenter signature and the descent illustration')}
      ${note('Tutorial opening','1920 × 1080 at 25 fps, silent. Keep E still. Reveal the orange line and title during the first second, then hold for four seconds. Use the still for reduced motion or when speech starts immediately. Leave room for subtitles.')}</div>
  </div>
  <div class="photo">${note('Documentary photographs','For a real cave or event, use a credited photograph with permission. Check consent, landmarks and location metadata. Caption what the image shows and name the photographer.')}</div>`)

const rules = [
  ['Original work','Use <a href="'+cc+'">CC BY-SA 4.0</a> for project text, layouts, templates, logo variants, fictional surveys and permitted illustrations, to the extent contributors hold the rights. Retain individual credits.'],
  ['Site screenshots','When no document is visible, credit Grottocenter under CC BY-SA 4.0. Link to the page and describe changes. Check for documents in the background.'],
  ['Surveys and documents','Use the exact licence and version on the document record, including for a screenshot or crop. Keep the title, author, source link and change history. Check each visible work. If rights are unclear, obtain permission or omit the work.'],
  ['Code and third parties','Repository code uses GNU AGPL v3.0 only. Fonts, site icons and third-party material keep their own terms and notices. Check them before distributing a combined file.']
]
add('Publishing','Which licence applies?',`
  <div class="rules">${rules.map(([k,v])=>note(k,v)).join('')}</div>
  <div class="example-credit">
    <h3>A document in the background</h3>
    <p>The Grottocenter homepage study shows PJ55. Its credit follows the drawing, including in a screenshot.</p>
    <p lang="fr"><a href="${site}ui/documents/15437">Topo du PJ55, grotte de l’Anniversaire</a> · Dessin de Christophe Lavorel, SCASSE, 2011–2012 · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr">CC BY-SA 3.0</a>. Extrait recadré et éclairci pour le fond de la page d’accueil de Grottocenter.</p>
  </div>`)

add('Publishing','Before you share',`
  <div class="last duo">
    <div>
      <h3>Final checks</h3>
      <ol>
        <li>Check the spelling of Grottocenter, signature size, clear space and Wikicaves credit.</li>
        <li>Follow the link and scan the QR code. Both should lead to <a href="${site}">grottocenter.org</a> in this campaign.</li>
        <li>Print at A3. Check contrast and fine lines. The poster proofs have no bleed. The drawing supplies about 96 ppi at full width. Ask the printer about resolution and bleed before a print run.</li>
        <li>Project the slides and read the questions, station numbers and line styles from the back row.</li>
        <li>Confirm source permissions and keep credits with every standalone export. Check the emblem attribution against Wikicaves records before release.</li>
      </ol>
    </div>
    <div class="sources">
      <h3>Credits for this guide</h3>
      <p><a href="${source}">Grottocenter contributors</a> · <a href="${cc}">CC BY-SA 4.0</a> for the original guide, layouts and fictional drawings. Retain attribution and describe changes when adapting them.</p>
      <p><a href="${commons}">Logo Grottocenter vectoriel</a> by Frederic Urien, 2015 · <a href="${cc}">CC BY-SA 4.0</a>. The site optimised the SVG. Contributors combined it with lettering and adapted colours and backgrounds.</p>
      <p>The fictional descent is an ImageGen illustration with a corrected headlamp beam. The survey is cropped and its stations enlarged on slides.</p>
      <p>Icons from <a href="https://github.com/GrottoCenter/grottocenter-front/tree/ef6bc7cc001c2e8a1097507b33ae494fdccac228/packages/web-app/src/assets/icons">grottocenter-front</a>. AddCircle from Google Material Icons via Material UI. Keep the icon notices. Figtree, Oswald and Noto Sans use the SIL Open Font License.</p>
      <p>See <b>RIGHTS.md</b> for the source register, <b>logo-options/CREDITS.txt</b> for the emblem and <b>visual-language/icon-notices.txt</b> for the badge.</p>
    </div>
  </div>`)

const front = `<main id="p1" class="cover">
  <div>${logo('E')}
    <div class="cover-title"><span class="kicker">Visual identity &nbsp; / &nbsp; Version 1</span>
      <h1>Brand<br>guide${dot}</h1></div>
    <div class="cover-credit"><p lang="fr">${credit}</p><p>For Wikicaves review &nbsp; · &nbsp; 22 December 2026</p></div>
  </div>${descent}
</main>`

const contents = `<div class="contents">${[pages.slice(0,7),pages.slice(7)].map((items,i)=>`<div>
  ${items.map(({title},j)=>{
    const n=3+i*7+j
    return `<a href="#p${n}"><b>${num(n)}</b><span>${title}</span></a>`
  }).join('')}
</div>`).join('')}</div>
<div class="start">
  ${logo('C2')}
  <p>Use this guide to prepare Grottocenter communications for Wikicaves. The campaign examples are in French. Select a title to jump to the page, or use the contents link in the footer to return here.</p>
</div>`

pages.unshift({topic:'Grottocenter',title:'Contents',body:contents})
export const count = pages.length + 1
export const book = front + pages.map(({title,topic,body},i) => `
  <main id="p${i+2}" class="page">
    <header><span class="kicker">${topic}</span><span>${num(i+2)} &nbsp; / &nbsp; ${count}</span></header>
    <h2>${title}${title.endsWith('?')?'':dot}</h2>
    <div class="content">${body}</div>
    <footer><span>Grottocenter &nbsp; / &nbsp; Brand guide v1 &nbsp; · &nbsp; Wikicaves review</span><a href="#p2">Contents</a></footer>
  </main>`).join('')
