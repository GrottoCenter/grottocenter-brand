import { readFile,writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import JSZip from 'jszip'
import { open } from 'fontkit'
import { horizontalLogo, outline, slogan, svg, tracking } from '../identity.mjs'
import { palette } from '../palette.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const source = path=>readFile('../'+path,'utf8')
const font = (family,weight)=>open('../node_modules/@fontsource/'+family+'/files/'+family+'-latin-'+weight+'-normal.woff2')
const figtree = await font('figtree',700)
const name = outline(figtree,'Grottocenter',tracking)
const line = outline(await font('noto-sans',400),slogan)
const emblem = await source('assets/grottocenter.svg')
const symbol = {width:195.56,height:126.36,art:emblem.slice(emblem.indexOf('<path'),emblem.indexOf('</svg>'))}
const ink = '#'+palette.midnight
// Work on outlines only. Positions are in Figtree's design units, positive y upwards.
const glyphs = Array.from(name.art.matchAll(/<path transform="translate\(([-.\d]+) 0\)" d="([^"]+)"/g),m=>({x:+m[1],d:m[2]}))
if(glyphs.length!==12 || name.width!==5805 || name.baseline!==712) throw Error('Check the Figtree outlines before rebuilding')

// The opening of the G is cut horizontally. Its lower arc settles on a short flat base.
const capital = 'M394 -7C177 -7 35 143 35 350C35 555 186 712 400 712C552 712 674 632 709 505H555C523 558 474 587 400 587C270 587 175 484 175 350C175 218 263 116 400 116H568V244H385V358H700V0H525C473 0 441 -7 394 -7Z'
// Low arch with a softened sill inside the two o's.
const arch = 'M290 105H376Q416 105 416 145V245C416 334 366 394 290 394C214 394 165 334 165 245V145Q165 105 205 105Z'
const roundedR='M57 0V500H186V407C224 469 286 502 366 502V442Q366 385 310 375C229 360 189 326 189 240V0Z'
const roundedC='M298 -12C139 -12 30 96 30 250C30 399 142 512 296 512C404 512 491 452 524 366L466 346Q414 328 374 359Q341 388 290 388C218 388 165 329 165 250C165 168 219 112 292 112Q343 112 378 144Q414 174 466 156L526 135C490 44 407 -12 298 -12Z'
const roundedT='M263 -12Q95 -12 95 150V388H14V500H95V580Q95 656 171 656H227V500H352V388H227V177Q227 110 290 110L348 111V76Q348 -12 263 -12Z'

// A single filled contour prevents hairline cracks between the two t's.
function joined(style,soft){
 const stem = x=>soft ? 'V580Q'+x+' 656 '+(x+76)+' 656H'+(x+132) : 'V656H'+(x+132)
 const middle = 'V500H463'
 const foot = soft ? 'V177Q595 110 658 110L716 111V76Q716 -12 631 -12' : 'V175Q595 110 650 110Q672 110 697 128L743 29Q691 -12 631 -12'
 const first = soft ? 'M263 -12Q95 -12 95 150' : 'M260 -12Q95 -12 95 146'
 const end = soft ? 'Q463 -12 463 150V'+(style==='vault'?288:388) : 'Q463 -12 463 146V'+(style==='vault'?288:388)
 const inner = soft ? 'V177Q227 110 285 110H337V76Q337 -12 263 -12Z' : 'V175Q227 110 279 110Q300 110 320 125L361 26Q317 -12 260 -12Z'
 return first+'V388H14V500H95'+stem(95)+middle+stem(463)+'V500H720V388H595'+foot+end+(style==='vault'?'C463 354 420 388 345 388C270 388 227 354 227 288':'H227')+inner
}
function draw({tt='plain',g=false,o=false,soft=false}={},range){
 const dx = tt==='plain'?0:-14
 const letters=glyphs.map(({x,d},i)=>{
   if(range && !range.includes(i))return ''
   const ch='Grottocenter'[i]
   if(tt!=='plain' && i===4) return ''
   if(tt!=='plain' && i===3) d=joined(tt,soft)
   else if(ch==='G' && g) d=capital
   else if(ch==='o' && o) d=d.slice(0,d.indexOf('Z')+1)+arch
   else if(soft){
     if(ch==='r')d=roundedR
     if(ch==='t')d=roundedT
     if(ch==='c')d=roundedC
     if(ch==='e')d=d.replace('Q338 106 364 123.5Q390 141 404 169L522 123','Q331 106 360 121Q403 147 456 134L522 119')
   }
   return '<path transform="translate('+(x+(i>=5?dx:0))+' 0)" d="'+d+'"/>'
 }).filter(Boolean).join('\n')
 return {...name,width:name.width+dx,art:'<g transform="translate(0 712) scale(1 -1)" fill="'+ink+'">\n'+letters+'\n</g>'}
}
const word = opts=>{const mark=draw(opts);return svg(mark.width,mark.height,mark.art)}
const logo = (opts,full=false)=>horizontalLogo(symbol,draw(opts),full?{line}:{})

// Compare each decision in isolation before combining the outlines.
const samples = [
 ['initial','Lettrage initial','Figtree gras, avec l’espacement de la charte.',{},[3,4],1980],
 ['traverse','Traverse commune','Une barre continue relie les deux « t ».',{tt:'bar'},[3,4],1980],
 ['voute','Double « t » en voûte','La courbe sous la barre dessine un passage.',{tt:'vault'},[3,4],1980],
 ['initiale','G à base droite','Un angle plus franc prolonge la ligne bleue du symbole.',{g:true},[0],340],
 ['arches','Ouvertures des « o »','Les deux « o » gardent leur contour rond. Leur base intérieure s’aplatit.',{o:true},[2],1338],
 ['courbes','Terminaisons arrondies','Les extrémités des « r », « t », « c » et « e » s’adoucissent.',{soft:true},[9],4720]
]
const mix={tt:'vault',soft:true}
const all=[]
for(const tt of ['plain','bar','vault'])for(const g of [false,true])for(const o of [false,true])for(const soft of [false,true]) all.push({tt,g,o,soft})
const id=({tt='plain',g=false,o=false,soft=false})=>[tt,g?'g':'',o?'o':'',soft?'soft':''].filter(Boolean).join('-')
const selectedMark = {tt:'vault'}
if (word(selectedMark) !== (await source('assets/wordmark.svg')).replaceAll('\r','')) throw Error('The released wordmark differs from the vaulted double t study')
const variants = Object.fromEntries(all.map(opt=>[id(opt),{word:word(opt),logo:logo(opt)}]))
const buildTag=(a,b)=>'<span class="over">'+a+'</span><span>'+b+'</span>'
const heading=(page,topic)=>'<header>'+buildTag('Grottocenter &nbsp; / &nbsp; Lettrage',topic+' &nbsp; · &nbsp; '+page+' / 02')+'</header>'
const footer='<footer><span>Grottocenter · Wikicaves</span><span>Étude de dessin des lettres &nbsp; / &nbsp; Figtree Bold &nbsp; · &nbsp; Bleu nuit #09212B</span></footer>'
const detail=([key,label,desc,opt,range,cx])=>'<svg aria-hidden="true" viewBox="'+(cx-490)+' -70 980 864">'+draw(opt,range).art+'</svg>'
const overview=`<main class="sheet overview">
  ${heading('01','Comparaison')}
  <h1>Un nom, cinq variations<em>.</em></h1>
  <div class="rows">${samples.map((sample,i)=>{
    const [key,label,desc,opt]=sample
    return `<article class="row"><div class="enlarged">${detail(sample)}</div>
      <div class="caption"><h2>${label}</h2><p>${desc}</p></div>
      <div class="art">${logo(opt)}</div>
      <button class="try" data-pick="${id(opt)}" aria-label="Essayer la version « ${label} »">Essayer</button></article>`
  }).join('')}</div>
  ${footer}
</main>`
const finalists=[
 ['Lettrage initial',{},'Les deux traverses sont séparées.'],
 ['Traverse commune',{tt:'bar'},'Une barre droite relie les deux « t ».'],
 ['Double « t » en voûte',selectedMark,'La courbe sous la traverse évoque un passage.']
]
const proofs=`<main class="sheet proofs">
  ${heading('02','Mise en situation')}
  <h1>De la couverture au menu<em>.</em></h1>
  <div class="proofgrid">${finalists.map(([label,opts,text])=>`<article>
    <div><h2>${label}</h2><p>${text}</p></div>
    <div class="large">${logo(opts,true)}</div>
    <div class="sizes"><span>185 px</span><div style="width:185px">${logo(opts)}</div>
    <span>144 px</span><div style="width:144px">${logo(opts)}</div></div>
  </article>`).join('')}</div>
  <div class="inverse">${logo(selectedMark).replaceAll(/fill="#[a-f0-9]{6}"/gi,'fill="#ffffff"')}
    <div><h2>Version retenue</h2><p>Les deux « t » forment une voûte sous la traverse commune. L’emblème, le « G », les « o » et les terminaisons conservent leur dessin d’origine.</p></div>
  </div>
  ${footer}
</main>`
const credits=(await source('logo-options/CREDITS.txt')).replace(/ The wordmark[\s\S]*?t’s\./,'')+'\nÉtude de lettrage Grottocenter. Modifications des contours Figtree Bold par les contributeurs du projet. Les formes sont des dessins vectoriels. Le symbole original est conservé. Noto Sans Regular pour le slogan.\n'
const experiments=`<main class="interactive">
<header>${buildTag('Grottocenter &nbsp; / &nbsp; Lettrage','Étude interactive')}</header>
<div class="tools">
  <div class="workspace">
    <div class="options">
    <label>Composition <select id="format"><option value="logo">Logo horizontal</option><option value="word">Nom seul</option><option value="full">Avec slogan</option></select></label>
    <label>Fond <select id="ground"><option value="paper">Ivoire</option><option value="white">Blanc</option><option value="night">Bleu nuit</option></select></label></div>
    <div id="canvas">
      <div class="current"><span>Avant</span><div id="origin">${logo({})}</div></div>
      <div class="candidate"><span id="label">Double « t » en voûte</span><div id="candidate">${logo(selectedMark)}</div></div>
    </div>
    <div class="mini"><span>En menu · 185 px</span><div id="mini"></div><span>Au minimum · 144 px</span><div id="tiny"></div></div>
  </div>
  <div class="tweaks">
    <h2>Composer le nom<em>.</em></h2>
    <fieldset><legend>Double « t »</legend>
     <label><input type="radio" name="tt" value="plain">Deux lettres séparées</label>
     <label><input type="radio" name="tt" value="bar">Traverse commune</label>
     <label><input type="radio" name="tt" value="vault" checked>Voûte</label>
    </fieldset>
    <fieldset><legend>Autres retouches</legend>
      <label><input type="checkbox" id="g">G à base droite</label>
      <label><input type="checkbox" id="o">Ouvertures des « o »</label>
      <label><input type="checkbox" id="soft">Terminaisons arrondies</label>
    </fieldset>
    <div class="actions"><button id="save">Télécharger le SVG</button><button id="reset">Réinitialiser</button></div>
  </div>
</div>
<p class="hint">Les cinq variations sont détaillées ci-dessous. Sélectionnez « Essayer » pour les reprendre et les combiner ici.</p>
</main>`
const styles=await readFile('study.css','utf8')
const script=await readFile('viewer.js','utf8')
const fontFace=async(family,weight,label)=>{
  const data=await readFile('../node_modules/@fontsource/'+family+'/files/'+family+'-latin-'+weight+'-normal.woff2')
  return '@font-face{font-family:'+label+';font-weight:'+weight+';src:url(data:font/woff2;base64,'+data.toString('base64')+')}'
}
const fonts=await fontFace('figtree',700,'Figtree')+await fontFace('noto-sans',400,'Noto')
const licences=await Promise.all(['figtree','noto-sans'].map(f=>source('node_modules/@fontsource/'+f+'/LICENSE')))
const metadata='<metadata>'+credits.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</metadata>'
const withCredit=s=>s.replace('</svg>',metadata+'</svg>')
const variantsFull=Object.fromEntries(all.map(opt=>[id(opt),{...variants[id(opt)],full:logo(opt,true)}]))
const html=`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Grottocenter · Le dessin du nom</title><style>${fonts}
${styles}</style></head>
<body>${experiments}${overview}${proofs}
<details><summary>Crédits et licences</summary><pre>${[credits,...licences].join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre></details>
<script>const designs=${JSON.stringify(variantsFull)},credit=${JSON.stringify(metadata)}
${script}</script>
</body></html>`
await writeFile('index.html',html)
const zip=new JSZip()
for(const [key,,,opts] of [...samples,['voute-arrondis','','',mix]]){
 for(const [type,art] of [['nom',word(opts)],['horizontal',logo(opts)],['signature',logo(opts,true)]]){
   zip.file(key+'/'+type+'.svg',withCredit(art))
 }
}
zip.file('CREDITS.txt',credits)
await writeFile('variantes-svg.zip',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
 const p=await browser.newPage({viewport:{width:1350,height:1120}})
 p.on('pageerror',err=>{throw err})
 await p.goto(new URL('index.html',import.meta.url).href)
 await p.emulateMedia({media:'print'})
 await p.evaluate(()=>document.fonts.ready)
 for(const [selector,title] of [['.overview','comparaison'],['.proofs','usages']]){
   const gap=await p.locator(selector).evaluate(el=>el.querySelector('footer').getBoundingClientRect().top-el.querySelector('footer').previousElementSibling.getBoundingClientRect().bottom)
   if(gap<8) throw Error(title+' bottom gap '+gap)
   await p.locator(selector).screenshot({path:title+'.png'})
 }
 await p.pdf({path:'lettrage.pdf',printBackground:true,preferCSSPageSize:true,tagged:true})
 await p.emulateMedia({media:'screen'})
 for(const w of [1420,980,768,375]){
   await p.setViewportSize({width:w,height:930})
   for(const format of ['full','word','logo']){
     await p.selectOption('#format',format)
     for(const btn of await p.locator('.try').all()){
       await btn.evaluate(el=>el.click())
       if(!await p.evaluate(()=>document.body.scrollWidth<=window.innerWidth && document.querySelector('#candidate svg').getBoundingClientRect().height>0))throw Error('Layout at '+w+'px')
     }
   }
 }
}finally{await browser.close()}
