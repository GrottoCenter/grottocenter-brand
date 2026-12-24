const $=sel=>document.querySelector(sel)
const options=['g','o','soft']
const labels={plain:'Lettrage initial',bar:'Traverse commune',vault:'Double « t » en voûte',g:'G à base droite',o:'Ouvertures des « o »',soft:'Terminaisons arrondies'}
function selected(){
  return [$('input[name=tt]:checked').value,...options.filter(k=>$('#'+k).checked)].join('-')
}
function artwork(key){
 const svg=designs[key][$('#format').value]
 return $('#ground').value==='night'?svg.replaceAll(/fill="#[a-f0-9]{6}"/gi,'fill="#FFFFFF"'):svg
}
function show(){
 const key=selected()
 $('#label').textContent=key.split('-').filter(k=>k!=='plain'||key==='plain').map(k=>labels[k]).join(' + ')
 $('#canvas').dataset.ground=$('#ground').value
 $('#origin').innerHTML=artwork('plain')
 $('#candidate').innerHTML=artwork(key)
 $('#mini').innerHTML=$('#tiny').innerHTML=designs[key].logo
}
function set(key){
 const [tt,...rest]=key.split('-')
 $('input[value="'+tt+'"]').checked=true
 for(const name of options) $('#'+name).checked=rest.includes(name)
 show()
}
for(const button of document.querySelectorAll('.try')) button.onclick=()=>{
 set(button.dataset.pick)
 $('.interactive').scrollIntoView()
 $('#format').focus({preventScroll:true})
}
$('.tools').onchange=show
$('#reset').onclick=()=>{ $('#ground').value='paper'; $('#format').value='logo'; set($('input[name=tt][checked]').value) }
$('#save').onclick=()=>{
 const link=document.createElement('a')
 const svg=artwork(selected()).replace('</svg>',credit+'</svg>')
 link.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))
 const filename=selected().split('-').map(k=>({plain:'standard',bar:'traverse',vault:'voute',soft:'courbes',g:'initiale',o:'arches'})[k]).join('-')
 link.download='grottocenter-'+filename+'-'+$('#format').value+($('#ground').value==='night'?'-blanc':'')+'.svg'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
show()
