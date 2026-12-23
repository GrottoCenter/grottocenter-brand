import { lang, t, campaign, view, uses as logoUses } from '../language.mjs'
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
  return image(`logo-options/${name}.svg`, id==='F' ? t("Symbole Grottocenter", "Grottocenter emblem") :
    ['A','E','B2'].includes(id) ? `Grottocenter — ${slogan}` : 'Grottocenter')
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
        <div class="safe">${logo('E')}<span>½ H</span><i>H</i></div>
      </div>
      <p class="caption">${t("E &nbsp; / &nbsp; Le cadre en pointillé délimite la zone de protection. H correspond à la hauteur du symbole, du sommet de l’arche au bas de la barre bleue.", "E &nbsp; / &nbsp; The dashed outline marks the minimum clear space. H is the height of the emblem, from the top of the arch to the bottom of the blue bar.")}</p>
    </div>
    <div class="notes">
      ${note(t("La signature E", "Start with E"),
        t("Utilisez la signature complète en couverture, en ouverture et en fin de présentation, ainsi que dans les génériques. Gardez le slogan avec le nom.", "Use the full signature on covers, opening and closing slides and video titles. Keep the slogan with the name."))}
      ${note(t("Une marge de ½ H", "Allow half an H"),
        t("Réservez au moins ½ H autour de la signature, slogan compris. Gardez textes, photos, logos partenaires et bords de page hors de cette zone.", "Leave at least ½ H on every side of the complete signature, including the slogan. Keep type, images, partner marks and page edges outside this space."))}
      ${note(t("Mise à l’échelle", "Scale as one piece"),
        t("Redimensionnez tout le bloc. L’espace entre le symbole et le G vaut ¼ H. Conservez les proportions, les couleurs et les espacements.", "Use the supplied artwork. The gap between the emblem and the G is ¼ H. Preserve the proportions, colours and spacing."))}
    </div>
  </div>
  <div class="stripe"><b>${t("Taille minimale", "At minimum size")}</b><span>${t("360 px + 22 px de chaque côté = 404 px", "360 px + 22 px on each side = 404 px")}</span><span>${t("75 mm + 4,6 mm de chaque côté = 84,2 mm", "75 mm + 4.6 mm on each side = 84.2 mm")}</span></div>`)

const uses = {
  E:t("Couvertures, début et fin de présentation", "Covers, openings and closing slides"),
  A:t("En-têtes des affiches", "Shallow poster headers"),
  B2:t("Couvertures centrées avec slogan", "Centred covers with the slogan"),
  C2:t("Diapos, menus et partenaires", "Content slides, navigation and partner lists"),
  D2:t("Colonnes et formats carrés", "Narrow columns and square layouts"),
  F:t("Profils et cadrages circulaires", "Profile pictures and circular crops")
}
add(t("Identité", "Identity"),t("Quel logo choisir ?", "Which logo fits?"),`
  <div class="catalogue">
    ${logos.map(l=>`<div class="option">
      <div class="sample logo-${l.id}">${logo(l.id)}</div>
      <div><h3>${l.id} &nbsp;·&nbsp; ${logoUses[l.id]}</h3><p>${uses[l.id]}</p>
      <b>${l.px} px &nbsp; / &nbsp; ${l.mm} mm</b></div></div>`).join('')}
  </div>
  <div class="duo small">
    ${note(t("Largeurs minimales", "Minimum artwork widths"),
        t("Ajoutez la zone de protection aux largeurs indiquées. F l’intègre déjà. Agrandissez le logo pour une projection ou une enseigne.", "Add clear space to these widths. F already includes it. Check the result at reading distance and enlarge it for projection or signage."))}
    ${note(t("Si le slogan devient illisible", "When the slogan is hard to read"),
        t("Passez de E ou A à C2, ou de B2 à D2. Imprimez la page 2 de logo-options/usage.pdf à 100 % et vérifiez la règle de 50 mm.", "Switch from E or A to C2, or from B2 to D2. Print page 2 of logo-options/usage.pdf at 100% and check its 50 mm ruler."))}
  </div>`)

add(t("Identité", "Identity"),t("Fonds et déclinaisons", "Backgrounds and artwork"),`
  <div class="modes">
    <div><div class="artwell light">${logo('E')}</div>${note(t("Couleurs d’origine", "Full colour"),
        t("Sur fond blanc ou ivoire, associez le symbole tricolore au lettrage bleu nuit. Conservez les trois couleurs du symbole.", "Use the original emblem and midnight lettering on white or ivory. Keep all three emblem colours intact."))}</div>
    <div><div class="artwell split">${logo('C2','midnight')}${logo('C2','black')}</div>${note(t("Une seule encre", "One ink"),
        t("Choisissez le bleu nuit en monochrome et le noir pour la photocopie. Vérifiez les détails sur papier.", "Choose midnight blue for a single-colour layout or solid black for a photocopy. Check the fine details on paper."))}</div>
    <div><div class="artwell dark">${logo('E','white')}</div>${note(t("Blanc sur fond sombre", "White on dark"),
        t("Sur un fond sombre uniforme, utilisez la version blanche transparente. Gardez les mêmes marges qu’en couleurs.", "Use the transparent white version on a uniform dark field. Allow the same clear space as for full colour."))}</div>
    <div><div class="artwell texture">${descent}${logo('E','on-midnight')}</div>${note(t("Sur une image chargée", "On a busy image"),
        t("Utilisez le cartouche bleu nuit fourni. La marge intégrée préserve la lisibilité du nom sur un fond texturé ou contrasté.", "Use the supplied midnight panel. Its built-in margin protects the lettering against texture and changes in tone."))}</div>
  </div>
  <p class="footnote"><b>${t("Formats", "File choice")}</b> &nbsp; ${t("Utilisez le SVG pour des contours nets à toute taille. Les PNG mesurent 2 400 px de large, ou 1 024 px pour F.", "Use SVG for sharp edges at any size. The PNG alternatives are 2,400 px wide, or 1,024 px for F.")}</p>`)

add(t("Identité", "Identity"),t("Wikicaves et partenaires", "Wikicaves and partners"),`
  <div class="roles">
    <div class="byline" lang="${lang}">${logo('E')}<div>${t("Un projet de<br>l’association", "A project of")}<strong>Wikicaves</strong></div></div>
    ${note(t("Crédit du projet", "Project credit"),
        t("Placez « Un projet de l’association Wikicaves » en pied de page. Si le visuel en est dépourvu, ajoutez le crédit à côté de E, hors de la zone de protection.", "Use “A Wikicaves project” in the footer by default. On a graphic without a footer, place it beside E, outside the clear space."))}
    <div class="byline dark" lang="${lang}">${logo('E','white')}<div>${credit}<strong>${campaign.support}</strong></div></div>
    ${note(t("Soutiens confirmés", "Confirmed support"),
        t("Ce modèle convient à la dernière diapo ou à un rapport si les deux organismes soutiennent l’action. Ne citez que les soutiens confirmés pour l’événement.", "Use this example on a closing slide or in a report only when both organisations support the activity. Name the actual supporters of each event."))}
    <div class="byline host" lang="${lang}"><div><strong>${t("Association Wikicaves", "Wikicaves Association")}</strong>${t("Assemblée générale", "General meeting")}</div><div>${t("Projet présenté", "Featured project")}${logo('C2')}</div></div>
    ${note(t("Wikicaves en premier", "Association first"),
        t("Pour les réunions et invitations de l’association, mettez Wikicaves en tête. Identifiez le projet présenté avec une seule signature C2.", "Lead with Wikicaves for association meetings and invitations. Use C2 once to identify Grottocenter as the project being presented."))}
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
    ${colour('orange',"Orange",t("Par touches pour la corde, le « + » ou le point final.", "Small accents on the rope, the “+” or the full stop."))}
  </div>
  <h3 class="palette-heading">${t("Couleurs secondaires", "Secondary colours")}</h3>
  <div class="support-colours">
    ${colour('brown',t("Brun", "Brown"),t("Légendes, textes secondaires et contours des parois.", "Captions, secondary text and cave wall outlines."))}
    ${colour('blue',t("Bleu", "Blue"),t("Liens et adresses soulignés sur fond clair.", "Underlined links and web addresses on light backgrounds."))}
    ${colour('midnight',t("Bleu nuit", "Midnight blue"),t("Nom et slogan du logo, fond des signatures blanches.", "Name and slogan in the logo, background for white logos."))}
  </div>
  <div class="palette-notes">
    <div class="colour-example">
      <strong class="display">${t("Atelier topo", "Survey workshop")}${dot}</strong>
      <p>${t("Apportez vos carnets de terrain.", "Bring your field notes.")}</p>
      <a href="${site}">grottocenter.org</a>
    </div>
    ${note(t("Lisibilité sur ivoire", "Legibility on ivory"),
      t("Le contraste atteint 12,82 pour le brun encre, 5,87 pour le bleu et 2,51 pour l’orange. Écrivez les consignes en brun encre.", "Contrast ratios are 12.82∶1 for ink, 5.87∶1 for blue and 2.51∶1 for orange. Set instructions in ink."))}
    ${note(t("Sur une topo", "On a survey"),
      t(`Gardez les couleurs et la légende d’origine. <a href="#p12">Page 12</a>, le style et l’épaisseur des traits distinguent les visées en orange foncé #${surveyColours.traverse}.`, `Keep the original colours and key. On <a href="#p12">page 12</a>, line style and weight distinguish legs from splays in deep orange #${surveyColours.traverse}.`))}
  </div>`)
add(t("Couleurs et typographie", "Colour and type"),t("La typographie en pratique", "Typography in use"),`
  <div class="specimens">
    <div class="live" lang="${lang}">Grottocenter</div>
    ${note(t("Figtree gras · 700", "Figtree Bold · 700"),
        t("Privilégiez le logo fourni. Pour le nom en texte éditable, utilisez le bleu nuit et un interlettrage de −0,02 em. Composez le slogan en Noto Sans normal.", "Use the supplied logo wherever possible. For the live name, set tracking to −0.02 em and use midnight blue. The slogan uses Noto Sans Regular."))}
    <div class="headline" lang="${lang}">${campaign.title}${dot}</div>
    ${note(t("Oswald gras · 700", "Oswald Bold · 700"),
        t("Rédigez des titres courts en capitales. Sur l’affiche A3, l’invitation tient sur une ligne. Un point orange peut terminer le titre.", "Use short, uppercase headlines. Give the invitation one line on the A3 poster. An orange full stop can punctuate the heading."))}
    <div class="bodytype" lang="${lang}">${campaign.question}<br><b>${campaign.action}</b><br>${campaign.where}</div>
    ${note(t("Noto Sans · 400 et 700", "Noto Sans · 400 and 700"),
        t("Composez les questions, légendes et consignes comme des phrases. Mettez l’action en gras et vérifiez la lisibilité en niveaux de gris.", "Use sentence case for questions, captions and instructions. Set the action in bold. Keep the wording clear when printed in greyscale."))}
    <div class="office" lang="${lang}"><b>${campaign.check}</b><br>${campaign.who}</div>
    ${note(t("Présentations modifiables", "Editable presentations"),
        t("Utilisez Arial Narrow pour les titres et Arial pour le texte. Insérez la signature en une seule image avec un texte alternatif. Vérifiez les polices avant la projection.", "Use Arial Narrow for titles and Arial for body text. Insert the signature as one image with alt text. Check font substitution before projecting."))}
  </div>`)

add(t("Campagne", "Campaign"),t("Le fil orange de la contribution", "The orange thread of contribution"),`
  <div class="thread-page">
    ${sheet('detail-crop',poster())}
    <div class="notes">
      ${note(t("Depuis la grotte", "Start underground"),
        t("La corde guide le regard dans le puits. Prolongez-la sur la page si elle mène naturellement à une action.", "The rope gives the eye a route through the shaft. Continue it onto the page when it leads naturally to an action."))}
      ${note(t("De la topo au partage", "Ask, then invite"),
        t("Demandez au lecteur s’il a topographié une grotte. Le fil passe au-dessus de la question et rejoint le « + » à hauteur de « Partagez votre travail ».", "Ask readers if they have surveyed a cave. Invite them to share their work. The line turns above the question and meets the “+” beside “Share your work”."))}
      ${note(t("Les repères du site", "Match the site"),
        t("Le « + » signale l’ajout d’un document. Le maillon sert à associer un document existant. Laissez le texte et le code QR dégagés.", "Use “+” for a new document and the link badge to associate an existing one. Keep the line clear of text and the QR code."))}
      ${note(t("Sur une topo", "Let the drawing speak"),
        t("La légende donne leur sens aux traits orange. Gardez le fil de la contribution en dehors du dessin technique.", "On a technical plan, let the legend define the orange marks. Keep the promotional line outside the drawing."))}
    </div>
  </div>`)

add(t("Campagne", "Campaign"),t("Deux affiches A3", "Two A3 posters"),`
  <div class="posters">
    ${sheet('mini',poster())}
    ${sheet('mini',poster(true))}
    <div class="notes">
      ${note(t("Grand public", "Public events"),
        t("La descente attire le regard. Alignez le pictogramme et le crédit à gauche. Placez l’adresse près du code QR.", "Use the descent to draw attention to the invitation. Align the icon and project credit with the left margin. Set the address beside the QR code."))}
      ${note(t("Ateliers en club", "Club workshops"),
        t("Pour apprendre à lire une topo, mettez le plan en avant. Placez l’adresse au-dessus du crédit.", "Lead with the survey when the audience is learning to read a plan. The address sits above the credit."))}
      ${note(t("Six colonnes", "Six columns"),
        t("Utilisez A en tête. Prévoyez des marges de 17,5 mm et des gouttières de 6,35 mm. L’image va jusqu’aux bords.", "Use A in the shallow header. Allow 17.5 mm side margins and 6.35 mm gutters. Run the image to both edges."))}
      ${note(t("Au format A3", "At full size"),
        t("Comptez environ 88 pt pour le titre, 25 pt pour le texte et 18 pt pour le crédit. Testez le code QR sur papier.", "Set the heading at about 88 pt and the body at 25 pt. Keep the credit at 18 pt. Check the QR code on the print."))}
    </div>
  </div>`)

add(t("Campagne", "Campaign"),t("Une diapo d’atelier", "A workshop slide"),`
  <div class="workshop">
    ${sheet('checklist',slide)}
    <div class="notes">
      ${note(t("Douze colonnes", "Twelve columns"),
        t("Sur 1 600 × 900 px, prévoyez des marges de 92 px et des gouttières de 24 px. Réservez sept colonnes aux questions et cinq au dessin.", "On a 1600 × 900 canvas, use 92 px side margins and 24 px gutters. Give the questions seven columns and the drawing five."))}
      ${note(t("Des phrases courtes", "Keep the text short"),
        t("Placez C2 et le plan à 72 px du haut. Composez les questions en 40 px, à 32 px des icônes de 64 px. Si besoin, répartissez le texte sur deux diapos.", "Place C2 and the plan 72 px from the top. Set questions at 40 px and leave 32 px after each 64 px icon. Split a long translation across slides if needed."))}
    </div>
  </div>
  <div class="symbols">
    <div><h3>${t("Pictogrammes du site", "Site icons")}</h3><p>${t("Gardez les couleurs et les fonds bruns des SVG. Associez chaque pictogramme à un libellé, hors de la topo.", "Keep the original colours and brown backgrounds. Pair each SVG with a label outside the survey.")}</p></div>
    ${Object.entries(icons).map(([id,label])=>`<div>${icon(id,66)}<b>${label}</b></div>`).join('')}
  </div>`)

const legend = [
  [`<path d="M37 5L53 33H21Z" stroke="#${surveyColours.station}" stroke-width="4" fill="white"/>`, t("Station principale", "Survey station"),t("Un triangle rouge évidé et un numéro repèrent chaque station. Laissez du blanc autour du symbole.", "An open red triangle and number identify a main station. Leave a white gap around the symbol.")],
  [`<path d="M3 19H71" stroke="#${surveyColours.traverse}" stroke-width="6" stroke-dasharray="12 6"/>`, t("Visée de cheminement", "Survey leg"),t("Des tirets orange épais relient les stations successives et indiquent le cheminement.", "Heavy orange dashes connect consecutive stations. Follow them to trace the traverse.")],
  [`<path d="M2 19L70 3M2 19H71M2 19L70 36" stroke="#${surveyColours.traverse}" stroke-width="2" fill="none"/>`, t("Visée d’habillage", "Laser splay"),t("Un trait fin relie la station à la première paroi dans la direction du tir laser. Son extrémité précise le contour.", "A fine line runs from a station to the first wall in that direction. Its endpoint records a wall detail.")]
]
add(t("Dessins techniques", "Technical drawings"),view.plan,`
  <div class="plan-page">
    <div>
      <p class="lead">${t("Placez la légende près du dessin. Variez la forme, le style et l’épaisseur des traits pour que le plan reste lisible sans couleur.", "Keep a key beside the drawing. Use weight, shape and line style so that readers can still follow the plan without colour.")}</p>
      ${legend.map(([mark,title,text])=>`<div class="key-row"><svg viewBox="0 0 74 38" aria-hidden="true">${mark}</svg>${note(title,text)}</div>`).join('')}
      <p class="caption">${t("Le symbole de station suit la", "The station symbol follows the")} <a href="https://www.carto.net/neumann/caving/cave-symbols/uis_signatures_${t("french","english")}.pdf#page=1">${t("liste des symboles de l’UIS", "UIS symbol list")}</a>. ${t("Les traits orange et la numérotation sont propres à cet exemple fictif. Sur une topo réelle, gardez les symboles, la légende, l’échelle, les crédits et la licence.", "The orange lines and numbering belong to this fictional example. Preserve the symbols, legend, scale, credits and licence of a real survey.")}</p>
    </div>
    <div>${image('assets/survey.svg',t("Plan fictif avec dix stations numérotées, visées en tirets et visées d’habillage fines", "Fictional cave plan with ten numbered stations, dashed legs and fine wall measurements"))}<p class="caption" lang="${lang}">${campaign.caption} &nbsp; · &nbsp; ${t("Stations 1.0 à 1.9", "Stations 1.0 to 1.9")}</p></div>
  </div>`)

add(t("Dessins techniques", "Technical drawings"),t("Lire une fiche d’équipement", "Reading a rigging sheet"),`
  <div class="rig-page">
    ${sheet('rig-example',rigging)}
    <div class="notes">
      ${note(t("Une seule corde", "One continuous rope"),
        t("C75 désigne une corde de 75 m. CP signifie « corde précédente ». Suivez le fil orange du P12 au P15 en passant par le P8.", "C75 introduces a 75 m rope. CP means the same rope continues. Follow the orange line through P12, P8 and P15."))}
      ${note(t("Lecture d’une ligne", "Read across a row"),
        t("Chaque 2S correspond à deux anneaux sur la coupe. La flèche vers la droite indique une main courante, celle vers le bas la descente en mètres.", "Each 2S matches a pair of rings in the extended profile. The right arrow marks a traverse handline. The down arrow gives the drop in metres."))}
      ${note(t("Hauteur et cote", "Depth and drop"),
        t("Au P8, ↓8 indique une descente de 8 m. Le pied du puits se situe à −20 m par rapport au départ. La cote finale est de −35 m.", "At P8, ↓8 indicates the second drop. The level at its foot is −20 m relative to the starting point. The final level is −35 m."))}
    </div>
  </div>
  <p class="profile-types"><b>${view.profile}</b> &nbsp; / &nbsp; ${view.extended} ${t('(exemple ci-dessus)','(shown above)')} &nbsp; · &nbsp; ${view.projected}.</p>
  <p class="footnote"><b>${t("Exemple pédagogique fictif.", "Fictional teaching example.")}</b> ${t("Montrez comment la fiche et la coupe se correspondent. Ne jamais utiliser ces données sur le terrain.", "Use this layout to explain how the sheet and profile match. Never use these data for field rigging.")}</p>`)

add(t("Images et mouvement", "Images and motion"),t("Montrer le monde souterrain", "Showing the underground"),`
  <div class="media">
    <div>${descent}${note("Illustrations",
        t("Pour une scène fictive, utilisez un dessin. Gardez la corde, le spéléologue et le faisceau dans le cadre. Placez le texte hors de l’image.", "Use a drawing for a fictional scene. Keep the rope, caver and headlamp beam together when cropping. Place type on a separate field."))}
      ${note(t("Images générées par IA", "AI imagery"),
        t("Seuls les dessins et schémas illustratifs sont autorisés. Aucune image photoréaliste générée par IA, y compris en fond, en miniature ou en vidéo.", "Only illustrative drawings and diagrams are permitted. Never use photorealistic AI imagery, including backgrounds, thumbnails and video frames."))}</div>
    <div>${image('title.png',t("Titre du tutoriel avec la signature et la descente", "Tutorial title frame with the Grottocenter signature and the descent illustration"))}
      ${note(t("Générique du tutoriel", "Tutorial opening"),
        t("1 920 × 1 080 à 25 images/s, sans son. La signature E reste fixe. Le fil et le titre apparaissent en une seconde, puis restent à l’écran quatre secondes. Utilisez l’image fixe pour limiter les mouvements ou commencer à parler dès l’ouverture. Réservez une place aux sous-titres.", "1920 × 1080 at 25 fps, silent. Keep E still. Reveal the orange line and title during the first second, then hold for four seconds. Use the still for reduced motion or when speech starts immediately. Leave room for subtitles."))}</div>
  </div>
  <div class="photo">${note(t("Photographies documentaires", "Documentary photographs"),
        t("Pour une cavité ou un événement réel, utilisez une photo autorisée et créditée. Vérifiez le consentement, les indices de localisation et les métadonnées. Légendez la photo et nommez son auteur.", "For a real cave or event, use a credited photograph with permission. Check consent, landmarks and location metadata. Caption what the image shows and name the photographer."))}</div>`)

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
        <li>${t("Imprimez en A3. Vérifiez les contrastes et les traits fins. Les épreuves sont sans fond perdu. Le dessin offre environ 96 ppp en pleine largeur. Consultez l’imprimeur sur la résolution et les fonds perdus avant le tirage.", "Print at A3. Check contrast and fine lines. The poster proofs have no bleed. The drawing supplies about 96 ppi at full width. Ask the printer about resolution and bleed before a print run.")}</li>
        <li>${t("Projetez les diapos. Du dernier rang, vérifiez les questions, les numéros de station et les types de traits.", "Project the slides and read the questions, station numbers and line styles from the back row.")}</li>
        <li>${t("Vérifiez les autorisations et joignez les crédits à chaque fichier diffusé. Confirmez la paternité du symbole auprès de Wikicaves avant publication.", "Confirm source permissions and keep credits with every standalone export. Check the emblem attribution against Wikicaves records before release.")}</li>
      </ol>
    </div>
    <div class="sources">
      <h3>${t("Crédits de la charte", "Credits for this guide")}</h3>
      <p><a href="${source}">${t("Contributeurs de Grottocenter", "Grottocenter contributors")}</a> · <a href="${cc}">CC BY-SA 4.0</a> ${t("pour la charte, les maquettes et dessins fictifs originaux. Conservez les crédits et indiquez les modifications.", "for the original guide, layouts and fictional drawings. Retain attribution and describe changes when adapting them.")}</p>
      <p><a href="${commons}">${t("Logo Grottocenter vectoriel", "Grottocenter vector logo")}</a> ${t("de Frederic Urien", "by Frederic Urien")}, 2015 · <a href="${cc}">CC BY-SA 4.0</a>. ${t("Le SVG a été optimisé pour le site. Les contributeurs ont ajouté le lettrage et adapté les couleurs et les fonds.", "The site optimised the SVG. Contributors combined it with lettering and adapted colours and backgrounds.")}</p>
      <p>${t("La descente fictive a été dessinée avec ImageGen. Le faisceau de la lampe a été corrigé. Sur les diapos, le plan est recadré et les stations agrandies.", "The fictional descent is an ImageGen illustration with a corrected headlamp beam. The survey is cropped and its stations enlarged on slides.")}</p>
      <p>${t("Pictogrammes de", "Icons from")} <a href="https://github.com/GrottoCenter/grottocenter-front/tree/ef6bc7cc001c2e8a1097507b33ae494fdccac228/packages/web-app/src/assets/icons">grottocenter-front</a>. ${t("AddCircle de Google Material Icons via Material UI. Conservez les notices. Figtree, Oswald et Noto Sans sont sous licence SIL Open Font License.", "AddCircle from Google Material Icons via Material UI. Keep the icon notices. Figtree, Oswald and Noto Sans use the SIL Open Font License.")}</p>
      <p>${t('Sources et mentions à conserver','Source records and notices')}&nbsp;·&nbsp; <b>RIGHTS.md</b>, <b>logo-options/CREDITS.txt</b>, <b>visual-language/icon-notices.txt</b>.</p>
    </div>
  </div>`)

const front = `<main id="p1" class="cover">
  <div>${logo('E')}
    <div class="cover-title"><span class="kicker">${t("Identité visuelle", "Visual identity")} &nbsp; / &nbsp; Version 1</span>
      <h1>${t("Charte<br>graphique", "Brand<br>guide")}${dot}</h1></div>
    <div class="cover-credit"><p lang="${lang}">${credit}</p><p>${t("Pour relecture par Wikicaves", "For Wikicaves review")} &nbsp; · &nbsp; ${t("22 décembre 2026", "22 December 2026")}</p></div>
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
  <p>${t("Utilisez cette charte pour préparer les supports Grottocenter de Wikicaves. Cliquez sur un titre pour ouvrir la page. Le lien en pied de page ramène au sommaire.", "Use this guide to prepare Grottocenter communications for Wikicaves. Select a title to jump to the page, or use the contents link in the footer to return here.")}</p>
</div>`

pages.unshift({topic:'Grottocenter',title:t('Sommaire','Contents'),body:contents})
export const count = pages.length + 1
export const book = front + pages.map(({title,topic,body},i) => `
  <main id="p${i+2}" class="page">
    <header><span class="kicker">${topic}</span><span>${num(i+2)} &nbsp; / &nbsp; ${count}</span></header>
    <h2>${title}${title.endsWith('?')?'':dot}</h2>
    <div class="content">${body}</div>
    <footer><span>Grottocenter &nbsp; / &nbsp; ${t("Charte graphique v1 &nbsp; · &nbsp; Relecture Wikicaves", "Brand guide v1 &nbsp; · &nbsp; Wikicaves review")}</span><a href="#p2">${t("Sommaire","Contents")}</a></footer>
  </main>`).join('')
