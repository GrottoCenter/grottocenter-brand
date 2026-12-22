import { palette, surveyColours } from './palette.mjs'

// Fictional plan view. Left and right offsets are independent at every station.
// Screen coordinates only. These points carry no geographic or survey data.
const passage = [
  [-28, 710, 24, 33], [57, 662, 37, 17], [140, 652, 64, 77],
  [194, 608, 58, 65], [216, 529, 22, 38], [188, 477, 33, 22],
  [200, 425, 51, 53], [298, 383, 46, 65], [369, 400, 76, 80],
  [427, 363, 48, 96], [455, 271, 16, 29], [434, 207, 32, 19],
  [461, 149, 51, 51], [555, 105, 34, 41], [669, -5, 16, 29]
]

export default function survey({ slide = false } = {}) {
  let seed = 127
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const number = x => Math.round(x * 10) / 10
  const points = a => a.map(([x, y]) => number(x) + ',' + number(y)).join(' ')
  const layers = []
  function wall(side) {
    const corners = passage.map(([x, y, left, right], i) => {
      const prev = passage[i-1] || passage[i]
      const next = passage[i+1] || passage[i]
      const angle = Math.atan2(next[1]-prev[1], next[0]-prev[0])
      const offset = side > 0 ? right : -left
      return [x - Math.sin(angle)*offset, y + Math.cos(angle)*offset]
    })
    const line = []
    for (let i=1; i<corners.length; i++) {
      const [x,y] = corners[i-1]
      const dx = corners[i][0]-x, dy = corners[i][1]-y
      const length = Math.hypot(dx,dy)
      const normal = [-side * dy/length, side * dx/length]
      for (let j=0; j<length; j+=3+rand()*9) {
        const d = 13*(rand()-.5) + 4*Math.sin(j/9)
        const px = x+j*dx/length+normal[0]*d, py = y+j*dy/length+normal[1]*d
        line.push([px,py])
        const depth = 3+rand()*13
        layers.push('M'+points([[px,py],[px+normal[0]*depth,py+normal[1]*depth]]))
      }
    }
    return line
  }
  const boundary = wall(1).concat(wall(-1).reverse())
  const debris = []
  for (const [x,y,r] of [[145,665,38],[221,440,23],[373,388,58],[315,361,20],[458,147,23],[410,419,25]]) {
    for(let i=0;i<34;i++) {
      const a = rand()*Math.PI*2, b = Math.sqrt(rand())*r
      const cx=x+b*Math.cos(a), cy=y+b*Math.sin(a), size=.5+Math.pow(rand(),3)*8
      const vertices = Array.from({length:5}, (_,j)=>{
        const t=a+j*1.257, w=size*(.6+rand()*.65)
        return [cx+w*Math.cos(t),cy+w*.66*Math.sin(t)]
      })
      debris.push('M'+points(vertices)+'Z')
    }
  }
  const traverse = passage.map(([x,y])=>[x,y])
  // UIS main measuring points. White clearance separates the red outline from the traverse.
  const markers = traverse.slice(1,-1).map(([x,y])=>
    `<g transform="translate(${x} ${y}) scale(${slide ? 1.3 : 1})" fill="white">
      <path d="M0 -9L8 5H-8Z" stroke="white" stroke-width="8"/>
      <path d="M0 -9L8 5H-8Z" stroke="#${surveyColours.station}" stroke-width="3"/>
    </g>`)
  const viewBox = slide ? '102 172 416 494' : '0 0 640 760'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="760" viewBox="${viewBox}">
    <title>Plan fictif avec stations principales en triangles rouges</title>
    <metadata>Topographie fictive · Grottocenter contributors · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/ · https://github.com/GrottoCenter/grottocenter-brand</metadata>
    <defs>
      <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M0 40h80 M40 0v80" stroke="#${palette.brown}" stroke-width=".6" opacity=".22"/>
        <path d="M35 40h10 M40 35v10" stroke="#${palette.brown}" opacity=".55"/>
      </pattern>
    </defs>
    <rect width="640" height="760" fill="#${palette.paper}"/>
    <rect width="640" height="760" fill="url(#grid)"/>
    <g stroke="#${palette.brown}" stroke-linejoin="round" fill="none">
      <path d="${layers.join('')}" stroke-width="1.1"/>
      <polygon points="${points(boundary)}" fill="#fff" stroke-width="3.5"/>
      <path d="${debris.join('')}" fill="#${palette.paper}" stroke-width=".9"/>
      <polyline points="${points(traverse)}" stroke="#${surveyColours.traverse}" stroke-width="${slide ? 6 : 4}" stroke-dasharray="${slide ? '13 7' : '9 5'}"/>
      ${markers.join('')}
    </g>
    <g transform="translate(96 105)" fill="#${palette.ink}">
      <path d="M0 -34L-11 20L0 10L11 20Z M0 -22L7 12L0 6Z" fill-rule="evenodd"/>
      <path d="M-5 -43v-15l10 15v-15" fill="none" stroke="#${palette.ink}" stroke-width="2"/>
    </g>
  </svg>`
}
