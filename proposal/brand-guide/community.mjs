import { readFileSync } from 'node:fs'
import { t, lang } from '../language.mjs'
import { slogan } from '../identity.mjs'
import { journey } from './journey.mjs'
import { addBadge, addDocument, addEntrance, posterFooter } from '../poster-footer.mjs'

const photos = JSON.parse(readFileSync(new URL('../assets/community/photos.json', import.meta.url)))
const alt = {
  descent:t("Une personne descend un puits à la lumière de sa frontale.", "A caver descends a shaft by headlamp."),
  ariane:t("À la bifurcation, un fil orange relie le téléphone d’une spéléo au « + » de la bulle de commentaire.", "At a junction, an orange thread connects a caver’s phone to the plus sign on the comment bubble."),
  visit:t("À la bifurcation, une spéléo consulte hors ligne la fiche enregistrée sur son téléphone.", "At a junction, a caver checks an offline copy of the cave record on her phone."),
  exploration:t("Trois spéléos équipés de kits font un relevé. Le fil orange relie le point visé au télémètre au « + » de l’icône d’entrée.", "Three cavers with tackle bags survey a passage. The orange thread links the laser target to the add entrance icon."),
  transmission:t("Deux générations de spéléos comparent un plan ancien et une version numérique. Le fil orange relie la pointe du crayon au « + » du document.", "Two generations of cavers compare a paper survey with a digital copy. The orange thread runs from the pencil tip to the add document icon."),
  water:t("Sur la berge, une spéléo observe à la loupe un petit invertébré sur la roche.", "A caver examines a tiny invertebrate on a rock with a magnifying glass from the bank.")
}
const art = key => {
  const sources = {descent:'../descent-v2',visit:'visit-v2',ariane:'ariane',exploration:'exploration-v2',water:'observe',transmission:'transmission'}
  const file = sources[key] ?? key+'-'+lang
  return '<img src="assets/community/'+file+'.png" alt="'+alt[key]+'">'
}

// Meet the thread at the bottom of the landscape crop.
const trail = `<svg class="trail" width="510" height="90" viewBox="0 0 510 90" aria-hidden="true">
  <path d="M485.4 0 V4 Q485.4 25 464 25 H158 Q135 25 135 48 V79" stroke="var(--orange)" stroke-width="4.3" fill="none"/>
</svg>
<div class="comment" aria-hidden="true">
  <svg viewBox="0 0 80 80">
    <path d="M9 0H71Q78 0 78 7V53Q78 60 71 60H26L2 78V7Q2 0 9 0Z" fill="var(--brown)"/>
    <path d="M16 16H42 M16 29H47 M16 42H40" stroke="var(--paper)" stroke-width="5"/>
  </svg>
  ${addBadge}
</div>`

// Carry the pencil stroke off the page without tracing over the survey.
const pencilThread = `<svg class="art-thread" width="750" height="826" viewBox="0 0 750 826" aria-hidden="true">
  <path d="M690 647 C730 691 637 689 637 736 Q637 759 614 759 H158 Q135 759 135 782 V813"
        fill="none" stroke="var(--orange)" stroke-width="4.3" stroke-linecap="round"/>
</svg>` + addDocument

// The survey shot ends on the rock at (285,474) in the 1774 × 887 engraving.
// Start the graphic thread there, accounting for the centred 1587 × 736 crop.
const surveyThread = `<svg class="art-thread" width="300" height="826" viewBox="0 0 300 826" aria-hidden="true">
  <path d="M255 396V736" stroke="var(--ink)" stroke-width="7" opacity=".58"/>
  <path d="M255 396V736 Q255 759 232 759 H158 Q135 759 135 782 V813"
        stroke="var(--orange)" stroke-width="4.3" fill="none"/>
  <circle cx="255" cy="395.3" r="6.8" fill="var(--orange)"/>
</svg>` + addEntrance
const icons = { transmission:pencilThread, ariane:trail, exploration:surveyThread }

export const questionTitle = t("Un passage à préciser ?", "A tricky turn to describe?")
export const headline = title => title.endsWith('?')
  ? title.slice(0,-1) + '<span class="spot">?</span>'
  : title + '<span class="spot">.</span>'

export const campaignTitle = t("Quatre invitations à contribuer", "Four ways to contribute")
const campaigns = [
  ['sortie',t("D’une sortie à l’autre", "From one trip to the next"),
    t("Les notes des autres vous ont été utiles ?", "Did other cavers’ notes help you?"),
    t("Complétez la fiche pour la prochaine équipe.", "Update the record for the next team."), journey],
  ['transmission',t("Faites vivre vos archives", "Bring your archives to life"),
    t("Une topo dort au local du club ?", "A survey gathering dust at the club?"),
    t("Avec l’accord des auteurs, publiez-la sur Grottocenter.", "With the authors’ permission, post it on Grottocenter.")],
  ['ariane',questionTitle,
    t("Vous avez hésité à une bifurcation ?", "Unsure which way to go at a junction?"),
    t("Au retour, laissez un commentaire.", "Leave a comment after your trip.")],
  ['exploration',t("Un réseau, plusieurs clubs", "One cave system, several clubs"),
    t("Où reprendre l’exploration ?", "Where should the next team pick up?"),
    t("Partagez vos rapports, plans et relevés.", "Share your reports, maps and survey data.")]
]
function clubPoster(key, title, question, action, artwork = art(key)) {
  return `<section class="club-poster club-${key}">
  <header><img src="logo-options/banner-fr.svg" alt="Grottocenter — ${slogan}">
    <h1${title.endsWith('?')?' class="question"':''}>${headline(title)}</h1></header>
  ${artwork}
  ${posterFooter(question,action,icons[key])}
</section>`
}
export const campaignKeys = campaigns.map(([key])=>key)
export const posters = campaigns.map(args=>clubPoster(...args))

const text = (heading,copy) => `<div class="note"><h3>${heading}</h3><p>${copy}</p></div>`
const scene = (key,title,copy,invite) => `<div class="scene">${art(key)}
  <div><h3>${title}</h3><p>${copy}</p><strong>${invite}</strong></div></div>`

export function photo(id,caption,creditOnly=false) {
  const {author,title,source,licence}=photos.find(p=>p.id===id)
  return `<figure><img src="assets/community/${id}.webp" alt="${caption}"><figcaption>
    ${creditOnly?'':'<p>'+caption+'</p>'}<a href="${source}">${title}</a><br>${author} · <a href="${licence}deed.${lang}">CC BY-SA 3.0</a>
  </figcaption></figure>`
}

export function communityPages(add) {
  const topic=t("Communauté", "Community")
  const scenes=t("Illustrations", "Illustrations")
  const field=t("Photographies documentaires", "Documentary photography")
  add(topic,t("Par les spéléos, pour les spéléos", "By cavers, for cavers"),`
    <div class="mission">
      ${photo(234679,t("Un binôme dans la galerie nord de l’aven du Mas de Cournon.", "Two cavers in the north passage of the Aven du Mas de Cournon."),true)}
      <div>
        <p class="mission-lead">${t("Aujourd’hui, vous préparez votre sortie grâce aux autres. Demain, d’autres la prépareront grâce à vous.", "Today you plan a trip with the help of other cavers. Tomorrow another team will plan theirs with your help.")}</p>
        <div class="notes">
          ${text(t("Une visite, un repère de plus", "A fresh look at a familiar cave"),t("Vous connaissez la cavité par cœur ? Si un cairn a disparu, indiquez un repère stable dans le descriptif. Si le passage bas était en eau, laissez un commentaire daté.", "Know the cave by heart? If a cairn has disappeared, add a lasting landmark to the description. If the low passage was flooded, leave a dated comment."))}
          ${text(t("D’un club à l’autre", "From one club to another"),t("Au retour, comparez vos notes. Une fiche d’équipement corrigée, un relevé ou une topo permettent à une autre équipe de poursuivre le travail.", "Compare notes after the trip. An updated rigging sheet, field notes or a survey can help another team pick up where you left off."))}
          ${text(t("Un savoir partagé dans le monde entier", "Sharing knowledge worldwide"),t("Spéléos, scientifiques et associations de protection mettent en commun leurs observations sur l’eau, la roche et la vie souterraine. Grottocenter intègre aussi des données de la <a href='https://blog-fr.grottocenter.org/2024/03/bd-cavites-sur-grottocenter.html'>BD Cavités du BRGM</a>.", "Cavers, researchers and conservation groups share observations on water, rock and underground life. Grottocenter also includes records from <a href='https://blog-fr.grottocenter.org/2024/03/bd-cavites-sur-grottocenter.html'>BRGM’s BD Cavités database</a>."))}
        </div>
      </div>
    </div>`)
  add(field,t("Les gestes et les personnes", "People at work"),`
    <div class="photo-pair">
      ${photo(145819,t("Sous un plafond bas, le carnet reste au premier plan.", "Under a low ceiling, the notebook takes centre stage."))}
      ${photo(234818,t("La silhouette donne l’échelle de la salle.", "A silhouette shows the scale of the chamber."))}
    </div>
    <p class="footnote">${t("Gardez les couleurs naturelles. Vérifiez l’accord des personnes identifiables et nommez le club avec son accord. Conservez le titre et le crédit près de l’image.", "Keep natural colours. Check consent for identifiable people and ask before naming a club. Keep the title and credit beside each image.")}</p>`)
  add(field,t("L’eau, la roche et le temps", "Water, rock and time"),`
    <div class="photo-spread">
      ${photo(234821,t("Le regard du spéléo conduit à la chute d’eau.", "The caver’s gaze leads to the waterfall."))}
      <div>
        ${photo(234070,t("Une source en crue le 23 décembre 2025, selon la notice.", "A spring in flood on 23 December 2025, according to the record."))}
        ${photo(234386,t("Stalagmites au sol et fistuleuses au plafond.", "Stalagmites on the floor and soda straws on the ceiling."))}
        <p class="photo-rule">${t("Ces trois photos proviennent de sites différents. Pour comparer des niveaux d’eau, montrez le même repère à deux dates. Vérifiez la sensibilité du lieu et retirez les données de localisation avant diffusion.", "These photographs show different sites. To compare water levels, use the same landmark on two dates. Check site sensitivity and remove location metadata before sharing.")}</p>
      </div>
    </div>`)
  add(scenes,t("Sous terre", "Underground"),`
    <div class="scenes">
      ${scene('descent',t("Parcourir", "Visit"),t("Le faisceau révèle les parois. Gardez la corde et le casque dans le cadre. Le contraste entre la silhouette et le vide donne la mesure du puits.", "The beam reveals the walls. Keep the rope and helmet in view. The contrast between the figure and the void conveys the scale of the shaft."),t("Le descriptif vous a-t-il aidés à trouver le passage ?", "Did the description help you find the passage?"))}
      ${scene('visit',t("Consulter la fiche hors ligne", "Check the cave record offline"),t("À la bifurcation, le binôme consulte sans réseau la fiche enregistrée sur le téléphone avant la sortie. Cadrez le téléphone et les deux départs.", "With no signal at the junction, the pair check the cave record they saved on their phone before the trip. Keep the phone and both passages in view."),t("Un repère manque ? Notez-le pour le retour.", "Missing a landmark? Make a note for later."))}
    </div>`)
  add(scenes,t("Transmettre et protéger", "Sharing and protecting"),`
    <div class="scenes">
      ${scene('transmission',t("Relier les générations", "Connect generations"),t("Le crayon relie le récit au dessin. Pour partager un document ancien, retrouvez les auteurs, la date, le club et les conditions de diffusion.", "The pencil connects the story to the drawing. Before sharing an old document, identify its authors, date, club and terms of reuse."),t("Quelle topo de votre club pourrait encore servir ?", "Which survey in your club archives could help another team?"))}
      ${scene('water',t("Comprendre et protéger", "Understand and protect"),t("Gardez la loupe, la roche et leur reflet dans le cadre. La spéléo reste sur la berge, sans toucher l’eau. Écartez tout indice permettant de retrouver un habitat fragile.", "Keep the magnifying glass, the rock and the reflection in view. The caver stays on the bank without touching the water. Omit details that might reveal a vulnerable habitat."),t("Qu’avez-vous observé cette fois-ci ?", "What did you notice on this visit?"))}
    </div>`)
  const voice = t('Rédaction','Writing')
  add(voice,t("La voix de Grottocenter", "The Grottocenter voice"),`
    <div class="voice-lead"><p>${slogan}</p>
    ${t("Gardez cette signature sur les supports institutionnels. Pour inviter à contribuer, partez d’une situation que les spéléos connaissent et proposez un geste précis.", "Keep this line on institutional materials. To invite a contribution, start with a familiar situation and suggest a specific action.")}</div>
    <div class="voice-lines">
      ${text(t("Avant la sortie","Before a trip"),t("Vous préparez une classique ? Consultez les derniers commentaires et la fiche d’équipement.", "Heading back to a favourite cave? Read recent trip comments and check the rigging sheet."))}
      ${text(t("Au retour","After a trip"),t("Un repère manque dans le descriptif ? Ajoutez-le pour la prochaine équipe.", "Missing a landmark in the description? Add it for the next team."))}
      ${text(t("Au local du club","At the club"),t("Vous avez retrouvé un carnet de terrain ? Identifiez les auteurs avant de partager leurs notes.", "Found a field notebook? Identify the authors before sharing their notes."))}
      ${text(t("Avec les scientifiques","With researchers"),t("Vous suivez une résurgence ? Précisez le lieu, la date et les conditions de chaque observation dans le relevé.", "Monitoring a resurgence? Record the site, date and conditions for each observation."))}
      ${text(t("Entre pays","Across borders"),t("Vous traduisez une fiche ? Gardez le nom local de la cavité, les unités de mesure et le lien vers la source.", "Translating a record? Keep the local cave name, units of measurement and a link to the source."))}
    </div>
    <p class="footnote">${t("En français, vouvoyez les lecteurs. Utilisez les mots du club, comme « topo ». Développez les sigles pour les partenaires et adaptez les exemples à chaque langue.", "Speak directly to cavers. Use the terms they use at their club. Expand abbreviations for partners and adapt the examples to each language.")}</p>`)
  const invitations = {
    sortie:[t("Étoffer une fiche", "Update a record"),t("Le binôme consulte la fiche avant de partir. Au retour, il signale que le passage bas était en eau.", "The pair check the cave record before setting out. Afterwards, they report that the low passage was flooded.")],
    transmission:[t("Transmettre", "Share club archives"),t("Une topo oubliée au local peut servir à d’autres. Le fil part du crayon et rejoint le document.", "A survey in the club archives can help other cavers. The thread runs from the pencil to the document icon.")],
    ariane:[t("Préciser un passage", "Clarify the route"),t("À la bifurcation, quel repère a manqué ? Le fil relie le téléphone à la bulle de commentaire.", "Which landmark would have helped at the junction? The thread links the phone to the comment bubble.")],
    exploration:[t("Explorer entre clubs", "Explore together"),t("Deux clubs explorent le même réseau et mettent en commun leurs comptes rendus sur la topographie interactive de Grottocenter. Le fil relie la visée laser à l’icône d’entrée.", "Two clubs explore the same cave system and share their trip reports on Grottocenter’s interactive survey. The laser line leads to the entrance icon.")]
  }
  add(t("Campagne","Campaign"),campaignTitle,`
    <div class="club-grid">${posters.map((poster,i)=>{
      const [title,copy] = invitations[campaignKeys[i]]
      return `<figure><div>${poster}</div>
        <figcaption><h3><span>${'ABCD'[i]}.</span> ${title}</h3><p>${copy}</p></figcaption></figure>`
    }).join('')}</div>`)
}
