import { credits } from './credits.mjs'
import { campaignKeys } from './community.mjs'
import { cp, mkdir, mkdtemp, readdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import JSZip from 'jszip'

const root = fileURLToPath(new URL('../',import.meta.url))
const output = join(root,'brand-guide')
const full = process.argv.includes('--full')
const refresh = process.argv.includes('--refresh')

// Render each language against its own outlined signatures and examples.
// Original studies, source artwork and the French logo archive stay untouched.
async function build(lang) {
  const temp = await mkdtemp(join(root,'node_modules','gc-review-'))
  const run = (...args) => execFileSync(process.execPath,args,{
    cwd:temp, stdio:'inherit', env:{...process.env,GROTTO_REVIEW_LANG:lang}
  })
  console.log(lang,temp)
  try {
    for (const dir of ['.','brand-guide','visual-language','logo-options','assets']) {
      await mkdir(join(temp,dir),{recursive:true})
      for (const file of await readdir(join(root,dir))) {
        if (/\.(mjs|css|svg)$/.test(file) || ['package.json','descent-v2.png'].includes(file))
          await cp(join(root,dir,file),join(temp,dir,file))
      }
    }
    await cp(join(root,'assets/community'),join(temp,'assets/community'),{recursive:true,
      filter:path=>!/-[a-z]{2}\.png$/.test(path)})
    await cp(join(root,'node_modules/@fontsource'),join(temp,'node_modules/@fontsource'),{recursive:true})
    run('build.mjs',...(full?[]:['--still']))
    run('logo-options/build.mjs')
    run('brand-guide/build.mjs')
    const guide = `grottocenter-v1-${lang}.pdf`
    const campaigns = `campaigns-${lang}.pdf`
    for (const f of [guide,campaigns,`affiches-${lang}.png`,`preview-${lang}.png`,`palette-${lang}.png`,`typography-${lang}.png`,
                     `thread-${lang}.png`,`imagery-${lang}.png`,
                     ...campaignKeys.flatMap(key=>[`${key}-${lang}.png`,`${key}-${lang}.pdf`])])
      await cp(join(temp,'brand-guide',f),join(output,f))
    if (full || refresh) {
      const archive = join(output,`grottocenter-review-${lang}.zip`)
      const zip = full ? new JSZip() : await JSZip.loadAsync(await readFile(archive),{checkCRC32:true})
      for (const file of ['poster-survey.pdf','workshop.pptx','visual-language/proof.pdf','visual-language/workshop.pdf'])
        zip.remove(file)
      zip.file(guide,await readFile(join(output,guide)))
      zip.file(campaigns,await readFile(join(output,campaigns)))
      for (const file of ['poster-descent.pdf','logo-options/partner-options.pdf',
        'logo-options/usage.pdf', ...(full ? ['title.png','opening.mp4'] : [])])
        zip.file(file,await readFile(join(temp,file)))
      for (const [file,body] of Object.entries(credits(lang))) zip.file(file,body)
      zip.file('visual-language/icon-notices.txt',await readFile(join(root,'visual-language/icon-notices.txt')))
      await writeFile(archive,await zip.generateAsync({type:'nodebuffer'}))
    }
  } finally {
    if (!process.env.KEEP_REVIEW_BUILD) await rm(temp,{recursive:true,force:true})
  }
}
for (const lang of ['fr','en']) await build(lang)
