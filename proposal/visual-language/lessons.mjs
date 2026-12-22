import { surveyColours } from '../palette.mjs'
import survey from '../survey.mjs'
import { anchorCode, pitches, ropeLength } from './section.mjs'

export const icons = {entrance:'Cave entrance',massif:'Massif',caver:'Caver',bibliography:'Bibliography'}
export const icon = (id, size) => `<img width="${size}" height="${size}" src="visual-language/${id}.svg" alt="">`
const compact = '<img class="compact" src="assets/grottocenter-horizontal.svg" alt="Grottocenter">'
export const plan = `<div class="lesson" lang="fr">
  ${compact}
  <h1>Lire une topo<span class="spot">.</span></h1>
  <div class="legend">
    <p><svg viewBox="0 0 90 40"><path d="M45 4L62 34H28Z" stroke="#${surveyColours.station}" stroke-width="5" fill="white"/></svg>Station principale numérotée</p>
    <p><svg viewBox="0 0 90 40"><path d="M2 20H88" stroke="#${surveyColours.traverse}" stroke-width="6" stroke-dasharray="14 8"/></svg>Visée entre deux stations</p>
    <p><svg viewBox="0 0 90 40"><path d="M4 20L82 2M4 20H86M4 20L82 38" stroke="#${surveyColours.traverse}" stroke-width="2.5"/></svg>Visées d’habillage au télémètre</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>Plan fictif, sans échelle</figcaption></figure>
</div>`
export const rigging = `<div class="lesson rigging" lang="fr">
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
export const slide = `<div class="lesson" lang="fr">
  ${compact}
  <h1>Avant de publier<span class="spot">.</span></h1>
  <div class="checks">
    <p>${icon('entrance',64)}Quelle cavité ce plan décrit-il&nbsp;?</p>
    <p>${icon('caver',64)}Qui a fait le relevé et quand&nbsp;?</p>
    <p>${icon('bibliography',64)}Avez-vous l’accord pour le diffuser&nbsp;?</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>Plan fictif, sans échelle</figcaption></figure>
</div>`
