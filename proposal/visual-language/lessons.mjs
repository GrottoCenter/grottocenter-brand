import { lang, t, campaign, view } from '../language.mjs'
import { surveyColours } from '../palette.mjs'
import survey from '../survey.mjs'
import { anchorCode, pitches, ropeLength } from './section.mjs'

export const icons = {entrance:t('Entrée','Cave entrance'),massif:'Massif',caver:t('Spéléologue','Caver'),bibliography:t('Bibliographie','Bibliography')}
export const icon = (id, size) => `<img width="${size}" height="${size}" src="visual-language/${id}.svg" alt="">`
const compact = '<img class="compact" src="assets/grottocenter-horizontal.svg" alt="Grottocenter">'
export const plan = `<div class="lesson" lang="${lang}">
  ${compact}
  <h1>${view.plan}<span class="spot">.</span></h1>
  <div class="legend">
    <p><svg viewBox="0 0 90 40"><path d="M45 4L62 34H28Z" stroke="#${surveyColours.station}" stroke-width="5" fill="white"/></svg>${t("Station principale numérotée", "Numbered survey station")}</p>
    <p><svg viewBox="0 0 90 40"><path d="M2 20H88" stroke="#${surveyColours.traverse}" stroke-width="6" stroke-dasharray="14 8"/></svg>${t("Visée entre deux stations", "Leg between two stations")}</p>
    <p><svg viewBox="0 0 90 40"><path d="M4 20L82 2M4 20H86M4 20L82 38" stroke="#${surveyColours.traverse}" stroke-width="2.5"/></svg>${t("Visées d’habillage au télémètre", "Laser splays to the walls")}</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>${campaign.caption}</figcaption></figure>
</div>`
export const rigging = `<div class="lesson rigging" lang="${lang}">
  ${compact}
  <h1>${t("Fiche d’équipement", "Rigging sheet")}<span class="spot">.</span></h1>
  <table>
    <thead><tr><th>${t("Puits", "Pitch")}</th><th>${t("Corde","Rope")}</th><th>${t("Amarrages", "Anchors")}</th><th>${t("Cote au pied", "Level at base")}</th></tr></thead>
    <tbody>${pitches.map((p,i)=>`<tr>
      <th scope="row">P${p.height}</th><td>${i===0?'C'+ropeLength:'CP'}</td>
      <td>${anchorCode} → ${anchorCode} ↓${p.height}</td><td>−${p.bottom} m</td>
    </tr>`).join('')}</tbody>
  </table>
  <div class="key">
    <p><b>C${ropeLength}</b> ${t('Corde de ','')}${ropeLength} m${t('',' rope')} <b>CP</b> ${t("Corde précédente", "Same rope")}</p>
    <p><b>${anchorCode}</b> ${t("Deux spits", "Two Spit anchors")} <b>→</b> ${t("Main courante", "Traverse")} <b>↓</b> ${t("Descente en m", "Drop in m")}</p>
  </div>
  <p class="warning">${t("Données fictives · Ne pas utiliser sur le terrain.", "Fictional data · Never use for rigging.")}</p>
  <figure><img src="visual-language/section.svg" alt="${t("Une seule corde relie les six paires de spits des puits P12, P8 et P15, de 0 à −35 m.", "One rope connects six pairs of anchors on P12, P8 and P15 from 0 to −35 m.")}"><figcaption>${view.extended} · ${t("corde continue", "continuous rope")}</figcaption></figure>
</div>`
export const slide = `<div class="lesson" lang="${lang}">
  ${compact}
  <h1>${campaign.check}<span class="spot">.</span></h1>
  <div class="checks">
    <p>${icon('entrance',64)}${t("Quelle cavité ce plan décrit-il&nbsp;?", "Which cave does this survey show?")}</p>
    <p>${icon('caver',64)}${campaign.who}</p>
    <p>${icon('bibliography',64)}${t("Avez-vous l’accord pour le diffuser&nbsp;?", "Do you have permission to share it?")}</p>
  </div>
  <figure>${survey({slide:true})}<figcaption>${campaign.caption}</figcaption></figure>
</div>`
