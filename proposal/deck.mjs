import { t, campaign } from './language.mjs'
import { writeFile } from 'node:fs/promises'
import JSZip from 'jszip'
import pptxgen from 'pptxgenjs'
import { palette } from './palette.mjs'
import { slogan, credit } from './identity.mjs'

// PptxGenJS hardcodes Office's link colours independently of the slide text.
async function writeDeck(pptx) {
  const zip = await JSZip.loadAsync(await pptx.write({outputType:'nodebuffer'}))
  const path = 'ppt/theme/theme1.xml'
  let theme = await zip.file(path).async('string')
  for (const role of ['hlink', 'folHlink']) {
    const tag = new RegExp(`<a:${role}><a:srgbClr val="[0-9a-f]{6}"/></a:${role}>`, 'i')
    if (!tag.test(theme)) throw Error(`Missing PowerPoint theme colour: ${role}`)
    theme = theme.replace(tag, `<a:${role}><a:srgbClr val="${palette.blue}"/></a:${role}>`)
  }
  zip.file(path,theme)
  await writeFile('workshop.pptx',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))
}

export async function makeDeck(primary, plan, qr, compact) {
  const pptx = new pptxgen()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.author = 'Grottocenter'
  pptx.title = campaign.title
  pptx.subject = t("Atelier de spéléologie participative", "Cave survey workshop")
  pptx.theme = {headFontFace:'Arial Narrow', bodyFontFace:'Arial', lang:t('fr-FR','en-GB')}
  const { ink, paper, orange, blue, brown } = palette
  const slide = () => {
    const s = pptx.addSlide()
    s.background = { color: paper }
    return s
  }
  function text(s, copy, x, y, w, h, fontSize, options={}) {
    s.addText(copy, {x,y,w,h, fontSize, fontFace:'Arial', color:ink, lang:t('fr-FR','en-GB'),
      margin:0, valign:'middle', paraSpaceAfter:0, paraSpaceBefore:0, ...options})
  }
  function rule(s, x, y, w, h=.05) {
    s.addShape(pptx.ShapeType.rect, {x,y,w,h,fill:{color:orange},line:{transparency:100}})
  }
  function signature(s) {
    const w = 5.54
    s.addImage({path:primary.path,x:.72,y:.68,w,h:w/primary.ratio,altText:'Grottocenter — '+slogan})
  }
  function heading(s, lines, y, size=58, width=6.1) {
    lines.forEach((line,i)=>text(s,line,.7,y-.05+i*.97,width,.98,size,
      {bold:true,fontFace:'Arial Narrow'}))
  }
  const cover=slide()
  signature(cover)
  cover.addImage({path:'assets/descent-v2.png',x:7.33,y:0,w:6,h:7.5,altText:t("Descente dans un puits souterrain", "Caver descending a shaft")})
  rule(cover,.76,2.64,.6)
  text(cover,t("ATELIER", "WORKSHOP"),1.56,2.48,4,.34,15,{bold:true,charSpacing:3})
  heading(cover,t(['PARTAGEZ','VOS TOPOS.'],['SHARE YOUR','SURVEYS.']),3.02)
  // PptxGenJS assigns a slide-specific relationship ID to each hyperlink.
  const address = () => ({bold:true, color:blue, hyperlink:{url:'https://grottocenter.org/'}})
  text(cover,'grottocenter.org',.76,6.02,5.8,.58,28,address())
  text(cover,credit,.76,6.68,5.8,.3,14,{color:palette.midnight})

  const content=slide()
  content.addImage({data:plan,x:7.9,y:.54,w:5.12,h:6.08,altText:t("Plan fictif. Les triangles rouges marquent les stations, les tirets relient les stations et les traits fins indiquent les visées vers les parois.", "Fictional plan view. Red triangles mark stations, dashes connect them and fine lines show wall measurements.")})
  content.addImage({path:compact.path,x:.76,y:.54,w:2.55,h:2.55/compact.ratio,altText:'Grottocenter'})
  heading(content,[campaign.check.toUpperCase()],1.32,45,7.15)
  const rows=[
    t("À quelle cavité ce plan se rapporte-t-il ?", "Which cave does this survey show?"),
    t("Qui a réalisé le relevé et à quelle date ?", "Who surveyed it and when?"),
    t("Avez-vous l’accord pour diffuser ce plan ?", "Do you have permission to share it?")
  ]
  rows.forEach((q,i)=>{
    const y=2.66+1.17*i
    rule(content,.76,y+.33,.42)
    text(content,q,1.41,y-.03,6,.76,22)
  })
  text(content,campaign.caption,7.9,6.73,5.12,.42,19,{align:'center',color:brown})
  const closing=slide()
  signature(closing)
  heading(closing,t(['AJOUTEZ','VOTRE PLAN.'],['ADD YOUR','SURVEY.']),2.4,58,7.4)
  text(closing,t("Retrouvez la fiche de la cavité sur", "Find the cave page on"),.76,4.78,7.75,.52,22)
  text(closing,'grottocenter.org',.76,5.41,7.7,.67,33,address())
  text(closing,credit,.76,6.32,7.7,.35,16,{color:palette.midnight})
  rule(closing,.76,2.1,.65)
  closing.addImage({data:qr,x:8.55,y:1.9,w:3.85,h:3.85,altText:t("Accéder à grottocenter.org", "Visit grottocenter.org")})
  await writeDeck(pptx)
}
