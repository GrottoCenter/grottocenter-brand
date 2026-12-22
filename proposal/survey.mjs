import { t } from './language.mjs'
import { palette, surveyColours } from './palette.mjs'

// Fictional local plan. Each row gives the station, label offset and splay
// directions clockwise from the page's right edge. No real cave coordinates.
const stations = [
  [42,695,12,16,[255,68]],
  [146,632,13,28,[193,261,72]],
  [207,523,12,23,[192,316]],
  [174,430,-53,7,[208,23]],
  [262,351,-29,-21,[191,263,57]],
  [381,374,16,24,[253,14,93]],
  [437,280,14,5,[180,322]],
  [391,192,-49,5,[117,285,12]],
  [493,117,13,26,[248,94]],
  [591,46,13,1,[227,81]]
]

// Independently drawn walls leave recesses and a side passage at station 4.
const left = [
  [-35,710],[33,668],[61,631],[90,623],[103,590],[135,576],[154,569],[168,541],
  [161,512],[139,483],[144,461],[108,441],[89,450],[59,433],[42,441],[30,427],
  [54,405],[70,397],[98,404],[127,391],[131,370],[161,354],[191,355],[204,318],
  [217,313],[234,282],[267,265],[290,269],[309,298],[343,305],[361,325],[394,308],
  [408,281],[397,259],[361,241],[358,220],[330,201],[313,162],[343,144],[356,115],
  [397,110],[420,136],[450,115],[461,82],[478,87],[516,49],[540,52],[606,-35]
]
const right = [
  [-15,760],[57,718],[94,707],[123,694],[162,704],[190,673],[195,640],[224,618],
  [216,599],[254,554],[243,528],[258,498],[220,481],[207,443],[227,421],[237,392],
  [258,398],[277,381],[302,397],[317,434],[345,452],[372,449],[399,475],[426,454],
  [435,420],[479,395],[491,364],[468,349],[481,307],[490,294],[484,268],[455,245],
  [467,217],[435,203],[449,175],[491,161],[511,150],[540,154],[559,138],[564,100],
  [607,93],[677,23]
]

function wall(points) {
  const result = []
  for (let i=1;i<points.length;i++) {
    const [x,y] = points[i-1]
    const dx = points[i][0]-x, dy = points[i][1]-y
    const length = Math.hypot(dx,dy)
    const steps = Math.ceil(length/5)
    for (let j=0;j<steps;j++) {
      const t = j/steps
      const offset = Math.sin(Math.PI*t)*(2.7*Math.sin(13*i+2*j)+1.5*Math.cos(21*i+5*j))
      result.push([x+t*dx-offset*dy/length,y+t*dy+offset*dx/length])
    }
  }
  return [...result,points.at(-1)]
}

const walls = [wall(left),wall(right)]
const cross = (a,b,c,d) => a*d-b*c

// Terminate each simulated laser shot at the first wall it meets.
function range([x,y],dx,dy) {
  let nearest = Infinity
  for (const side of walls) {
    for (let i=1;i<side.length;i++) {
      const [a,b] = side[i-1]
      const u = side[i][0]-a, v = side[i][1]-b
      const det = cross(dx,dy,u,v)
      if (!det) continue
      const t = cross(a-x,b-y,u,v)/det, s = cross(a-x,b-y,dx,dy)/det
      if (s>=0 && s<=1 && t>0) nearest = Math.min(t,nearest)
    }
  }
  return nearest
}

const n = v => Math.round(v*10)/10
const xy = ([x,y]) => n(x)+','+n(y)
const rays = stations.flatMap((station,i)=>{
  const [x,y,,,angles] = station
  if (i && range(station,stations[i-1][0]-x,stations[i-1][1]-y)<=1)
    throw Error('Traverse crosses a wall at station '+i)
  return angles.map(angle=>{
    const dx = Math.cos(angle*Math.PI/180), dy = Math.sin(angle*Math.PI/180)
    const r = range(station,dx,dy)
    if (!Number.isFinite(r)) throw Error('Open splay at station '+i+', angle '+angle)
    return 'M'+xy(station)+'L'+xy([x+r*dx,y+r*dy])
  })
})

// Small clusters of angular blocks in the wider chambers.
const blocks = [[121,626,5],[124,644,8],[137,653,4],[154,672,6],[162,654,3],
  [179,616,6],[188,604,4],[183,588,3],[214,508,5],[230,513,7],[233,502,3],
  [102,428,4],[88,420,7],[72,421,5],[153,416,5],[166,398,9],[177,386,5],
  [250,300,5],[264,290,7],[274,304,4],[296,349,9],[313,354,5],[311,340,6],
  [359,423,9],[374,430,5],[344,414,6],[390,446,6],[405,422,7],[441,368,6],
  [421,351,3],[454,379,4],[388,218,6],[372,197,4],[353,176,9],[367,167,6],
  [351,159,3],[418,160,4],[524,130,7],[536,127,4],[544,112,5]]
const rocks = blocks.map(([x,y,r])=>
  `<path transform="translate(${x} ${y}) rotate(${x*y%180}) scale(${r})" d="M-1 0L-.3-.8.9-.5.7.7-.5 1Z" stroke-width="${n(1.2/r)}"/>`).join('')

export default function survey({slide=false}={}) {
  const box = slide?'110 145 392 465.5':'0 0 640 760'
  const outline = walls[0].concat(walls[1].slice().reverse()).map(xy).join(' ')
  const markers = stations.map(([x,y])=>`<g transform="translate(${x} ${y}) scale(${slide?1.18:1})">
    <path d="M0 -9L8 5H-8Z" stroke="#fff" stroke-width="7"/>
    <path d="M0 -9L8 5H-8Z" stroke="#${surveyColours.station}" stroke-width="3"/>
  </g>`).join('')
  const labels = stations.map(([x,y,dx,dy],i)=>
    `<text x="${x+dx}" y="${y+dy}">1.${i}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="760" viewBox="${box}">
    <title>${t('Plan fictif · stations, cheminement et visées d’habillage au télémètre','Fictional plan view with stations, survey legs and laser splays')}</title>
    <metadata>Topographie fictive · Grottocenter contributors · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/ · https://github.com/GrottoCenter/grottocenter-brand</metadata>
    <defs>
      <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M0 40h80 M40 0v80" stroke="#${palette.brown}" stroke-width=".6" opacity=".22"/>
        <path d="M35 40h10 M40 35v10" stroke="#${palette.brown}" opacity=".55"/>
      </pattern>
    </defs>
    <rect width="640" height="760" fill="#${palette.paper}"/>
    <rect width="640" height="760" fill="url(#grid)"/>
    <polygon points="${outline}" fill="white"/>
    <g fill="#${palette.paper}" stroke="#${palette.brown}" stroke-linejoin="round">${rocks}</g>
    <g fill="none" stroke-linejoin="round">
      <path d="${rays.join('')}" stroke="#${surveyColours.traverse}" stroke-width="${slide?1.9:1.35}" opacity=".72"/>
      <path d="${walls.map(side=>'M'+side.map(xy).join(' ')).join('')}" stroke="#${palette.brown}" stroke-width="3.3"/>
      <polyline points="${stations.map(xy).join(' ')}" stroke="#${surveyColours.traverse}" stroke-width="${slide?5:4}" stroke-dasharray="10 5"/>
    </g>
    <g fill="white" stroke-linejoin="round">${markers}</g>
    <g fill="#${palette.ink}" font-family="Arial,sans-serif" font-weight="bold" font-size="${slide?17:15}" stroke="white" stroke-width="3.5" paint-order="stroke">${labels}</g>
    <g transform="translate(${slide?'148 220':'76 241'})" fill="#${palette.ink}">
      <path d="M0 -34L-11 20L0 10L11 20Z M0 -22L7 12L0 6Z" fill-rule="evenodd"/>
      <path d="M-5 -43v-15l10 15v-15" fill="none" stroke="#${palette.ink}" stroke-width="2"/>
    </g>
  </svg>`
}
