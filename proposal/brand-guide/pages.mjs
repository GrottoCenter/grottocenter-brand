import { lang, t, campaign, uses as logoUses } from '../language.mjs'
import { logos } from '../logo-options/variants.mjs'
import { credit, slogan } from '../identity.mjs'
import { palette } from '../palette.mjs'
import { communityPages, headline, questionTitle } from './community.mjs'
import { poster } from '../layout.mjs'

const source = 'https://github.com/GrottoCenter/grottocenter-brand'
const commons = 'https://commons.wikimedia.org/wiki/File:Logo_Grottocenter_vectoriel.svg'
const cc = 'https://creativecommons.org/licenses/by-sa/4.0/'
const site = 'https://grottocenter.org/'
const num = n => String(n).padStart(2,'0')
const dot = '<span class="spot">.</span>'
const image = (path, alt) => `<img src="${path}" alt="${alt}">`
const logo = (id, mode) => {
  const name = mode ? `variants/${mode}/${id}` : logos.find(l => l.id===id).file
  return image(`logo-options/${name}.svg`, id==='avatar' ? t("Symbole Grottocenter", "Grottocenter emblem") :
    ['primary','centred'].includes(id) ? `Grottocenter — ${slogan}` : 'Grottocenter')
}
const descent = image('assets/descent-v2.png',t("Un spéléologue descend un puits sur une corde orange", "Illustration of a caver descending a shaft on an orange rope"))
const note = (title, text) => `<div class="note"><h3>${title}</h3><p>${text}</p></div>`
const sheet = (name, body) => `<div class="sheet ${name}">${body}</div>`
const pages = []
function add(topic, title, body) {
  pages.push({topic, title, body})
}

add(t("Identité", "Identity"),t("La signature principale", "The primary signature"),`
  <div class="identity">
    <div>
      <div class="construction">
        <div class="safe">${logo('primary')}<span>½ H</span><i>H</i></div>
      </div>
      <p class="caption">${t("Le cadre en pointillé délimite la zone de protection. H correspond à la hauteur du symbole, du sommet de l’arche au bas de la barre bleue.", "The dashed outline marks the minimum clear space. H is the height of the emblem, from the top of the arch to the bottom of the blue bar.")}</p>
    </div>
    <div class="notes">
      ${note(t("Quand l’utiliser", "When to use it"),
        t("Utilisez la signature principale sur les affiches et les couvertures, en début et en fin de présentation et dans les génériques. Gardez le slogan avec le nom.", "Use the primary signature on posters, covers, opening and closing slides and video titles. Keep the slogan with the name."))}
      ${note(t("Une marge de ½ H", "Allow half an H"),
        t("Réservez au moins ½ H autour de la signature, slogan compris. Gardez textes, photos, logos partenaires et bords de page hors de cette zone.", "Leave at least ½ H on every side of the complete signature, including the slogan. Keep type, images, partner marks and page edges outside this space."))}
      ${note(t("Mise à l’échelle", "Scale as one piece"),
        t("Redimensionnez tout le bloc. L’espace entre le symbole et le G vaut ¼ H. Conservez les proportions, les couleurs et les espacements.", "Use the supplied artwork. The gap between the emblem and the G is ¼ H. Preserve the proportions, colours and spacing."))}
    </div>
  </div>
  <div class="stripe"><b>${t("Taille minimale", "At minimum size")}</b><span>${t("360 px + 22 px de chaque côté = 404 px", "360 px + 22 px on each side = 404 px")}</span><span>${t("75 mm + 4,6 mm de chaque côté = 84,2 mm", "75 mm + 4.6 mm on each side = 84.2 mm")}</span></div>`)

const uses = {
  primary:t("Affiches, couvertures et génériques", "Posters, covers and video titles"),
  centred:t("Compositions centrées avec slogan", "Centred covers and layouts with the slogan"),
  horizontal:t("Menus, diapos et partenaires", "Menus, slides and partner lists"),
  stacked:t("Colonnes et formats carrés", "Columns and square layouts"),
  avatar:t("Profils carrés ou circulaires", "Square or circular profiles")
}
add(t("Identité", "Identity"),t("Quel logo choisir ?", "Which logo fits?"),`
  <div class="catalogue">
    ${logos.map(l=>`<div class="option">
      <div class="sample logo-${l.id}">${logo(l.id)}</div>
      <div><h3>${logoUses[l.id]}</h3><p>${uses[l.id]}</p>
      <b>${l.px} px &nbsp; / &nbsp; ${l.mm} mm</b></div></div>`).join('')}
  </div>
  <div class="duo small">
    ${note(t("Largeurs minimales", "Minimum artwork widths"),
        t("Ajoutez la zone de protection aux largeurs indiquées. L’avatar l’intègre déjà. Agrandissez le logo pour une projection ou une enseigne.", "Add clear space to these widths. The avatar already includes it. Check the result at reading distance and enlarge it for projection or signage."))}
    ${note(t("Si le slogan devient illisible", "When the slogan is hard to read"),
        t("Choisissez le logo horizontal ou vertical. Imprimez la page 2 de logo-options/usage.pdf à 100 % et vérifiez la règle de 50 mm.", "Use the horizontal or stacked logo. Print page 2 of logo-options/usage.pdf at 100% and check its 50 mm ruler."))}
  </div>`)

add(t("Identité", "Identity"),t("Fonds et déclinaisons", "Backgrounds and artwork"),`
  <div class="modes">
    <div><div class="artwell light">${logo('primary')}</div>${note(t("Couleurs d’origine", "Full colour"),
        t("Sur fond blanc ou ivoire, associez le symbole tricolore au lettrage bleu nuit. Conservez les trois couleurs du symbole.", "Use the original emblem and midnight lettering on white or ivory. Keep all three emblem colours intact."))}</div>
    <div><div class="artwell split">${logo('horizontal','midnight')}${logo('horizontal','black')}</div>${note(t("Une seule encre", "One ink"),
        t("Choisissez le bleu nuit en monochrome et le noir pour la photocopie. Vérifiez les détails sur papier.", "Choose midnight blue for a single-colour layout or solid black for a photocopy. Check the fine details on paper."))}</div>
    <div><div class="artwell dark">${logo('primary','white')}</div>${note(t("Blanc sur fond sombre", "White on dark"),
        t("Sur un fond sombre uniforme, utilisez la version blanche transparente. Gardez les mêmes marges qu’en couleurs.", "Use the transparent white version on a uniform dark field. Allow the same clear space as for full colour."))}</div>
    <div><div class="artwell texture">${descent}${logo('primary','on-midnight')}</div>${note(t("Sur une image chargée", "On a busy image"),
        t("Utilisez le cartouche bleu nuit fourni. La marge intégrée préserve la lisibilité du nom sur un fond texturé ou contrasté.", "Use the supplied midnight panel. Its built-in margin protects the lettering against texture and changes in tone."))}</div>
  </div>
  <p class="footnote"><b>${t("Formats", "File choice")}</b> &nbsp; ${t("Utilisez le SVG pour des contours nets à toute taille. Les PNG mesurent 2 400 px de large, ou 1 024 px pour l’avatar.", "Use SVG for sharp edges at any size. The PNG alternatives are 2,400 px wide, or 1,024 px for the avatar.")}</p>`)

add(t("Identité", "Identity"),t("Wikicaves et partenaires", "Wikicaves and partners"),`
  <div class="roles">
    <div class="byline" lang="${lang}">${logo('primary')}<div>${t("Un projet de<br>l’association", "A project of")}<strong>Wikicaves</strong></div></div>
    ${note(t("Crédit du projet", "Project credit"),
        t("En pied de page, centrez « Un projet de l’association Wikicaves » sous grottocenter.org. Sans pied de page, placez le crédit à côté de la signature principale, hors de sa zone de protection.", "Centre “A Wikicaves project” below grottocenter.org in the footer. Without a footer, place the credit beside the primary signature, outside the clear space."))}
    <div class="byline dark" lang="${lang}">${logo('primary','white')}<div>${credit}<strong>${campaign.support}</strong></div></div>
    ${note(t("Soutiens confirmés", "Confirmed support"),
        t("Ce modèle convient à la dernière diapo ou à un rapport si les deux organismes soutiennent l’action. Ne citez que les soutiens confirmés pour l’événement.", "Use this example on a closing slide or in a report only when both organisations support the activity. Name the actual supporters of each event."))}
    <div class="byline host" lang="${lang}"><div><strong>${t("Association Wikicaves", "Wikicaves Association")}</strong>${t("Assemblée générale", "General meeting")}</div><div>${t("Projet présenté", "Featured project")}${logo('horizontal')}</div></div>
    ${note(t("Wikicaves en premier", "Association first"),
        t("Pour les réunions et invitations de l’association, mettez Wikicaves en tête. Utilisez le logo horizontal une seule fois pour identifier le projet.", "Lead with Wikicaves for association meetings and invitations. Use the horizontal logo once to identify Grottocenter as the project being presented."))}
  </div>
  <p class="footnote">${t("Ces exemples utilisent les noms en toutes lettres. Vérifiez les autorisations et les marges avant d’ajouter un logo partenaire.", "These examples use names in plain text. Check permission and spacing before adding a partner logo.")}</p>`)

const colour = (key, name, use) => `<div class="colour-entry ${key}" style="background:var(--${key})">
  <h3>${name} <span>#${palette[key]}</span></h3><p>${use}</p>
</div>`
add(t("Couleurs et typographie", "Colour and type"),t("Le rôle des couleurs", "Colour by function"),`
  <h3 class="palette-heading">${t("Trois couleurs de base", "Three core colours")}</h3>
  <div class="core-colours">
    ${colour('paper',t("Ivoire", "Ivory"),t("Fond des affiches et des diapos.", "Background for posters and slides."))}
    ${colour('ink',t("Brun encre", "Ink"),t("Titres, texte, consignes et codes QR.", "Headings, body text and QR codes."))}
    ${colour('orange',"Orange",t("Le fil, le « + » et la ponctuation des grands titres.", "The rope, the “+” and punctuation in large headings."))}
  </div>
  <h3 class="palette-heading">${t("Couleurs secondaires", "Secondary colours")}</h3>
  <div class="support-colours">
    ${colour('brown',t("Brun", "Brown"),t("Légendes, textes secondaires et contours des parois.", "Captions, secondary text and cave wall outlines."))}
    ${colour('blue',t("Bleu", "Blue"),t("Liens et adresses soulignés sur fond clair.", "Underlined links and web addresses on light backgrounds."))}
    ${colour('midnight',t("Bleu nuit", "Midnight blue"),t("Nom et slogan du logo, fond des signatures blanches.", "Name and slogan in the logo, background for white logos."))}
  </div>
  <div class="palette-notes">
    <div class="colour-example">
      <strong class="display">${t("Sortie du club", "Club trip")}${dot}</strong>
      <p>${t("Consultez la fiche avant de partir.", "Read the cave page before you go.")}</p>
      <a href="${site}">grottocenter.org</a>
    </div>
    ${note(t("Lisibilité sur ivoire", "Legibility on ivory"),
      t("Le contraste atteint 12,82 pour le brun encre, 5,87 pour le bleu et 2,51 pour l’orange. Écrivez les consignes en brun encre.", "Contrast ratios are 12.82∶1 for ink, 5.87∶1 for blue and 2.51∶1 for orange. Set instructions in ink."))}
    ${note(t("Sur une topo", "On a survey"),
      t("Conservez les couleurs, la légende et les crédits du document. Placez les éléments de campagne à l’extérieur du dessin.", "Keep the document’s colours, key and credits. Place campaign elements outside the drawing."))}
  </div>`)
add(t("Couleurs et typographie", "Colour and type"),t("La typographie en pratique", "Typography in use"),`
  <div class="specimens">
    <div class="display-samples">
      <div class="call">${headline(campaign.title)}</div>
      <div class="ask">${headline(questionTitle)}</div>
    </div>
    ${note(t("Oswald · 600 et 700", "Oswald · 600 and 700"),
      t("Sur les affiches, privilégiez les minuscules en demi-gras (600). Réservez les capitales en gras (700) aux accroches fortes. Dans un grand titre, le point final ou le point d’interrogation peut reprendre l’orange du fil.", "On posters, use sentence case in semibold (600). Reserve bold capitals (700) for short, emphatic headlines. In a large heading, the full stop or question mark can pick up the orange of the rope."))}
    <div class="editorial">${t("Par les spéléos,<br>pour les spéléos", "By cavers,<br>for cavers")}${dot}</div>
    ${note("Figtree · 700",
      t("Pour les titres de la plaquette et des publications, reprenez la police du nom Grottocenter. Pour le logo, utilisez la signature fournie.", "Use the typeface of the Grottocenter name for headings in guides and publications. Use the supplied artwork for the logo."))}
    <div class="bodytype">${campaign.question}<br><b>${campaign.action}</b></div>
    ${note(t("Noto Sans · 400 et 700", "Noto Sans · 400 and 700"),
      t("Composez les textes, légendes et fiches techniques en 400 et les actions en gras. La ponctuation garde la couleur du texte.", "Use regular type (400) for body text, captions and technical sheets. Keep punctuation the same colour as the text. Use bold for an action or a key detail."))}
  </div>
  <div class="type-platforms">
    <p><b>${t("Site web", "Website")}</b> ${t("Conservez les polices de l’appareil.", "Keep the device’s system fonts.")}</p>
    <p><b>${t("Diapos modifiables", "Editable slides")}</b> ${t("Arial Narrow pour les titres, Arial pour le texte. Insérez le logo en une seule image.", "Use Arial Narrow for headings and Arial for body text. Insert the logo as a single image.")}</p>
  </div>`)

communityPages(add)

add(t("Campagne", "Campaign"),t("Le fil orange de la contribution", "The orange thread of contribution"),`
  <div class="thread-page">
    ${sheet('detail-crop',poster())}
    <div class="notes">
      ${note(t("Depuis la grotte", "Start underground"),
        t("La corde guide le regard dans le puits. Prolongez-la sur la page si elle mène naturellement à une action.", "The rope gives the eye a route through the shaft. Continue it onto the page when it leads naturally to an action."))}
      ${note(t("De la topo au partage", "Ask, then invite"),
        t("Demandez au lecteur s’il a topographié une grotte. Centrez le pictogramme sur les deux lignes du message. Le fil rejoint le « + » en haut à droite.", "Ask readers if they have surveyed a cave. Centre the icon beside both lines of copy. The thread meets the “+” in the top right corner."))}
      ${note(t("Les repères du site", "Match the site"),
        t("Le « + » ajoute un document, un commentaire ou une entrée. Le maillon associe un document existant. Laissez le code QR dégagé.", "Use “+” to add a document, comment or entrance. Use the link icon for an existing document. Keep the text and QR code clear."))}
      ${note(t("Sur une topo", "Let the drawing speak"),
        t("La légende donne leur sens aux traits orange. Gardez le fil de la contribution en dehors du dessin technique.", "On a technical plan, let the legend define the orange marks. Keep the promotional line outside the drawing."))}
    </div>
  </div>`)

add(t("Campagne", "Campaign"),t("L’affiche de la descente", "The descent poster"),`
  <div class="posters">
    ${sheet('mini',poster())}
    <div class="notes">
      ${note(t("Rencontres spéléos", "Caving events"),
        t("La descente attire le regard. À gauche, posez la question puis indiquez l’action en gras. À droite, centrez le crédit Wikicaves sous l’adresse, près du code QR.", "Use the descent to draw attention to the invitation. On the left, follow the question with the action in bold. On the right, centre the Wikicaves credit under the address beside the QR code."))}
      ${note(t("Six colonnes", "Six columns"),
        t("Placez la signature principale en haut. Marges de 17,5 mm et gouttières de 6,35 mm. L’image va jusqu’aux bords.", "Place the primary signature at the top. Allow 17.5 mm side margins and 6.35 mm gutters. Run the image to both edges."))}
      ${note(t("Au format A3", "At full size"),
        t("Comptez environ 88 pt pour le titre, 20 pt pour la question, 26 pt pour l’action et 14 pt pour le crédit. Testez le code QR sur papier.", "Set the heading at about 88 pt, the question at 20 pt, the action at 26 pt and the credit at 14 pt. Check the QR code on the print."))}
    </div>
  </div>`)

add(t("Images et mouvement", "Images and motion"),t("Montrer le monde souterrain", "Showing the underground"),`
  <div class="media">
    <div class="notes">
      ${note(t("En priorité, la photographie documentaire", "Choose documentary photography first"),
        t("Pour montrer le monde souterrain, privilégiez une photo du lieu, du geste ou des personnes. Vérifiez les droits, le consentement, les indices de localisation et les métadonnées. Légendez la photo et créditez son auteur.", "To show the underground world, start with a photograph of the place, activity or people. Check permissions, consent, location clues and metadata. Include a caption and credit the photographer."))}
      ${note(t("En second choix, l’illustration", "Use illustration as a second choice"),
        t("Pour évoquer une scène fictive ou expliquer un geste, choisissez un dessin. Dans la gravure de la descente, gardez la corde, le spéléo et le faisceau dans le cadre. Placez le texte hors de l’image.", "Choose a drawing to depict a fictional scene or explain an action. When cropping the descent, keep the rope, caver and headlamp beam together. Place text outside the image."))}
      ${note(t("Images générées par IA", "AI imagery"),
        t("Seuls les dessins et schémas illustratifs sont autorisés. Aucune image photoréaliste générée par IA, y compris en fond, en miniature ou en vidéo.", "Only illustrative drawings and diagrams are permitted. Never use photorealistic AI imagery, including backgrounds, thumbnails and video frames."))}
    </div>
    <div>${image('title.png',t("Titre du tutoriel avec la signature et la descente", "Tutorial title frame with the Grottocenter signature and the descent illustration"))}
      ${note(t("Générique du tutoriel", "Tutorial opening"),
        t("1 920 × 1 080 à 25 images/s, sans son. La signature principale reste fixe. Le fil et le titre apparaissent en une seconde, puis restent à l’écran quatre secondes. Utilisez l’image fixe pour limiter les mouvements ou commencer à parler dès l’ouverture. Réservez une place aux sous-titres.", "1920 × 1080 at 25 fps, silent. Keep the primary signature still. Reveal the orange line and title during the first second, then hold for four seconds. Use the still for reduced motion or when speech starts immediately. Leave room for subtitles."))}</div>
  </div>`)

const rules = t([
  ['Créations originales','La licence <a href="'+cc+'">CC BY-SA 4.0</a> couvre textes, maquettes, modèles, variantes du logo, topos fictives et illustrations autorisées, dans la limite des droits détenus. Conservez les crédits.'],
  ['Captures du site','Sans document visible, créditez Grottocenter sous CC BY-SA 4.0. Indiquez la page et les modifications. Vérifiez aussi l’arrière-plan.'],
  ['Topos et documents','Reprenez la licence exacte et sa version sur la fiche du document, même pour une capture ou un extrait. Conservez titre, auteur, lien et historique. Vérifiez chaque œuvre visible. En cas de doute, demandez une autorisation ou retirez l’œuvre.'],
  ['Code et créations tierces','Le code du dépôt est sous GNU AGPL v3.0 uniquement. Les polices, pictogrammes du site et éléments tiers gardent leurs propres conditions et notices. Vérifiez-les avant diffusion.']
], [
  ['Original work','Use <a href="'+cc+'">CC BY-SA 4.0</a> for project text, layouts, templates, logo variants, fictional surveys and permitted illustrations, to the extent contributors hold the rights. Retain individual credits.'],
  ['Site screenshots','When no document is visible, credit Grottocenter under CC BY-SA 4.0. Link to the page and describe changes. Check for documents in the background.'],
  ['Surveys and documents','Use the exact licence and version on the document record, including for a screenshot or crop. Keep the title, author, source link and change history. Check each visible work. If rights are unclear, obtain permission or omit the work.'],
  ['Code and third parties','Repository code uses GNU AGPL v3.0 only. Fonts, site icons and third-party material keep their own terms and notices. Check them before distributing a combined file.']
])
add(t("Diffusion", "Publishing"),t("Quelle licence appliquer ?", "Which licence applies?"),`
  <div class="rules">${rules.map(([k,v])=>note(k,v)).join('')}</div>
  <div class="example-credit">
    <h3>${t("Un document en arrière-plan", "A document in the background")}</h3>
    <p>${t("La page d’accueil étudiée montre la topo du PJ55. Le crédit accompagne le dessin, y compris dans une capture.", "The Grottocenter homepage study shows PJ55. Its credit follows the drawing, including in a screenshot.")}</p>
    <p lang="${lang}"><a href="${site}ui/documents/15437">${t("Topo du PJ55, grotte de l’Anniversaire", "Survey of PJ55, Grotte de l’Anniversaire")}</a> · ${t("Dessin de Christophe Lavorel", "Drawing by Christophe Lavorel")}, SCASSE, 2011–2012 · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.${lang}">CC BY-SA 3.0</a>. ${t("Extrait recadré et éclairci pour le fond de la page d’accueil de Grottocenter.", "Cropped and lightened for the Grottocenter homepage background.")}</p>
  </div>`)

add(t("Diffusion", "Publishing"),t("Avant de diffuser", "Before you share"),`
  <div class="last duo">
    <div>
      <h3>${t("Vérifications finales", "Final checks")}</h3>
      <ol>
        <li>${t("Vérifiez l’orthographe de Grottocenter, la taille et la zone de protection de la signature et le crédit Wikicaves.", "Check the spelling of Grottocenter, signature size, clear space and Wikicaves credit.")}</li>
        <li>${t("Ouvrez le lien et scannez le code QR. Pour cette campagne, les deux mènent à", "Follow the link and scan the QR code. Both should lead to")} <a href="${site}">grottocenter.org</a>.</li>
        <li>${t("Imprimez en A3. Vérifiez les contrastes et les traits fins. Les épreuves sont sans fond perdu. Comptez environ 96 ppp pour la descente et 107 ppp pour les gravures en paysage. Consultez l’imprimeur sur la résolution et les fonds perdus avant le tirage.", "Print at A3. Check contrast and fine lines. The poster proofs have no bleed. Allow about 96 ppi for the descent and 107 ppi for the landscape drawings. Ask the printer about resolution and bleed before a print run.")}</li>
        <li>${t("Vérifiez que le fil rejoint le « + » et que le pictogramme est centré sur les deux lignes du message.", "Check that the thread reaches the “+” and the icon is centred beside both lines of copy.")}</li>
        <li>${t("Vérifiez les autorisations et joignez les crédits à chaque fichier diffusé. Confirmez la paternité du symbole auprès de Wikicaves avant publication.", "Confirm source permissions and keep credits with every standalone export. Check the emblem attribution against Wikicaves records before release.")}</li>
      </ol>
    </div>
    <div class="sources">
      <h3>${t("Crédits de la charte", "Credits for this guide")}</h3>
      <p><a href="${source}">${t("Contributeurs de Grottocenter", "Grottocenter contributors")}</a> · <a href="${cc}">CC BY-SA 4.0</a> ${t("pour la charte, les maquettes et dessins fictifs originaux. Conservez les crédits et indiquez les modifications.", "for the original guide, layouts and fictional drawings. Retain attribution and describe changes when adapting them.")}</p>
      <p><a href="${commons}">${t("Logo Grottocenter vectoriel", "Grottocenter vector logo")}</a> ${t("de Frederic Urien", "by Frederic Urien")}, 2015 · <a href="${cc}">CC BY-SA 4.0</a>. ${t("Le SVG a été optimisé pour le site. Les contributeurs ont ajouté le lettrage et adapté les couleurs et les fonds.", "The site optimised the SVG. Contributors combined it with lettering and adapted colours and backgrounds.")}</p>
      <p>${t("Les gravures fictives ont été créées avec ImageGen. Photos p. 9–11 sous CC BY-SA 3.0, reproduites en JPEG sans recadrage.", "ImageGen created the fictional engravings. Photos on pages 9–11 are uncropped JPEG reproductions under CC BY-SA 3.0.")}</p>
      <p>${t("Pictogrammes de", "Icons from")} <a href="https://github.com/GrottoCenter/grottocenter-front/tree/ef6bc7cc001c2e8a1097507b33ae494fdccac228/packages/web-app/src/assets/icons">grottocenter-front</a>. ${t("AddCircle de Google Material Icons via Material UI. Conservez les notices. Figtree, Oswald et Noto Sans sont sous licence SIL Open Font License.", "AddCircle from Google Material Icons via Material UI. Keep the icon notices. Figtree, Oswald and Noto Sans use the SIL Open Font License.")}</p>
      <p>${t('Sources et mentions à conserver','Source records and notices')}&nbsp;·&nbsp; <b>RIGHTS.md</b>, <b>logo-options/CREDITS.txt</b>, <b>visual-language/icon-notices.txt</b>.</p>
    </div>
  </div>`)

const front = `<main id="p1" class="cover">
  <div>${logo('primary')}
    <div class="cover-title"><span class="kicker">${t("Identité visuelle", "Visual identity")} &nbsp; / &nbsp; Version 1</span>
      <h1>${t("Charte<br>graphique", "Brand<br>guide")}${dot}</h1></div>
    <div class="cover-credit"><p lang="${lang}">${credit}</p><p>${t("Pour relecture par Wikicaves", "For Wikicaves review")} &nbsp; · &nbsp; ${t("24 décembre 2026", "24 December 2026")}</p></div>
  </div>${descent}
</main>`

const split = Math.ceil(pages.length/2)
const contents = `<div class="contents">${[pages.slice(0,split),pages.slice(split)].map((items,i)=>`<div>
  ${items.map(({title},j)=>{
    const n=3+i*split+j
    return `<a href="#p${n}"><b>${num(n)}</b><span>${title}</span></a>`
  }).join('')}
</div>`).join('')}</div>
<div class="start">
  ${logo('horizontal')}
  <p>${t("Pour présenter Grottocenter à votre club, commencez par les photographies des pages 9 à 11. Choisissez ensuite une invitation à contribuer à la page 15.", "To introduce Grottocenter at your club, start with the photographs on pages 9 to 11. Then choose one of the invitations to contribute on page 15.")}</p>
</div>`

pages.unshift({topic:'Grottocenter',title:t('Sommaire','Contents'),body:contents})
export const count = pages.length + 1
export const book = front + pages.map(({title,topic,body},i) => `
  <main id="p${i+2}" class="page">
    <header><span class="kicker">${topic}</span><span>${num(i+2)} &nbsp; / &nbsp; ${count}</span></header>
    <h2>${headline(title)}</h2>
    <div class="content">${body}</div>
    <footer><span>Grottocenter &nbsp; / &nbsp; ${t("Charte graphique v1 &nbsp; · &nbsp; Relecture Wikicaves", "Brand guide v1 &nbsp; · &nbsp; Wikicaves review")}</span><a href="#p2">${t("Sommaire","Contents")}</a></footer>
  </main>`).join('')
