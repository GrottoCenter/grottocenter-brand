import { t } from '../language.mjs'
import { palette, surveyColours } from '../palette.mjs'

// One fictional rope, shared by all three pitches. The length is an example
// for reading a sheet, not a calculation from the drawn section.
export const ropeLength = 75
export const pitches = [
  {height:12, start:38, head:124},
  {height:8, start:184, head:248},
  {height:15, start:304, head:376}
]
let depth = 0
for (const pitch of pitches) {
  pitch.top = depth
  depth += pitch.height
  pitch.bottom = depth
}

const y = metres => 80 + metres*15
const level = metres => metres ? '−'+metres+' m' : '0 m'
export const anchorCode = '2S'

// Each pair has two open rings and a shared low point. The rope follows a
// single path through the low points, with slack above each landing.
function ropeTrace() {
  const rope = [], pairs = []
  for (const [i,p] of pitches.entries()) {
    const h = y(p.top)-18
    for (const x of [p.start,p.head]) {
      pairs.push(`<path d="M${x-10} ${h-14}l10 14 10-14"/>
        <circle cx="${x-10}" cy="${h-14}" r="5.5"/>
        <circle cx="${x+10}" cy="${h-14}" r="5.5"/>`)
    }
    if (i===0) rope.push(`M${p.start} ${h}`)
    else {
      const prev = pitches[i-1].head
      rope.push(`C${prev} ${h+12} ${prev+10} ${h+11} ${p.start} ${h}`)
    }
    rope.push(`Q${(p.start+p.head)/2} ${h+9} ${p.head} ${h}V${y(p.bottom)-24}`)
  }
  const last = pitches.at(-1)
  rope.push(`q0 17 10 17l13 -3`)
  return `<g stroke-linecap="round" stroke-linejoin="round">
    <path id="rope" d="${rope.join(' ')}" fill="none" stroke="#${surveyColours.traverse}" stroke-width="5"/>
    <g fill="white" stroke="#${palette.ink}" stroke-width="3">${pairs.join('\n    ')}</g>
    <circle cx="${last.head+23}" cy="${y(last.bottom)-10}" r="5" fill="#${surveyColours.traverse}"/>
  </g>`
}

// Draw the walls independently, preserving the lips of the three shafts.
const floor = 'M14 75l22 4 12-6 15 9 18-3 15 1 5 19-9 13 5 16-11 20 4 25-8 9 8 15-1 24 11 8-2 22 17 10 18-1 12-5 25 6 22-4 9 4 17-1 2 17-9 23 5 10-13 22 5 17-2 18 17 11 25 2 9-5 12 3 19-3 18 6 14-6 22 5 2 30-7 12 3 18-9 18 5 33-10 22 11 14-4 20 8 17-3 25 10 8 11 7 18 1 22-3 15 8 16-4 18 6'
const roof = 'M14 33l20 2 16-9 20 5 23-8 20 9 22-4 25 12 8 23-6 18 11 20-7 28 11 15-3 32 6 10-5 18 5 13 22-6 16 6 13-9 20 2 17-11 13 8 7 22-3 19 8 16-7 27 5 14-5 16 6 8 20-8 12 6 15-6 31 4 11-10 16 5 9 21-4 21 9 16-7 23 6 15-4 22 9 26-9 31 6 23-7 21 4 12-6 17 9 6 14-5 20 12'

export function section() {
  const levels = [0,...pitches.map(p=>p.bottom)]
  const guides = levels.map(d=>`<path d="M12 ${y(d)}H452" stroke="#${palette.brown}" opacity=".36" stroke-dasharray="6 6"/>
    <text x="562" y="${y(d)+9}" text-anchor="end">${level(d)}</text>`).join('')
  const labels = pitches.map(p=>`<text x="${p.head-53}" y="${y((p.top+p.bottom)/2)+9}" text-anchor="end" font-weight="bold">P${p.height}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="576" height="684" viewBox="0 0 576 684">
  <title>${t("Coupe développée fictive · trois puits successifs", "Fictional extended profile · three successive pitches")}</title>
  <desc>${t("Une corde orange continue relie les puits P12, P8 et P15. Deux paires d’amarrages par puits. Cotes au pied de −12, −20 et −35 mètres. Exemple fictif sans valeur de terrain.", "A continuous orange rope links P12, P8 and P15. Two pairs of anchors per pitch. Levels at the base are −12, −20 and −35 metres. Fictional data for illustration only.")}</desc>
  <metadata>Grottocenter contributors · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/</metadata>
  <rect width="576" height="684" fill="#${palette.paper}"/>
  <path fill="white" fill-rule="evenodd" d="${roof}H448V670H14Z ${floor}V670H14Z"/>
  <g stroke="#${palette.brown}" stroke-width="3.5" stroke-linejoin="round" fill="none">
    <path d="${floor}"/>
    <path d="${roof}"/>
  </g>
  <g font-family="Arial,sans-serif" font-size="28" fill="#${palette.ink}">
    ${guides}
    ${labels}
  </g>
  ${ropeTrace()}
</svg>\n`
}
