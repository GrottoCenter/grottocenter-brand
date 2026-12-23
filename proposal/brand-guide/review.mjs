import { credits } from './credits.mjs'
import { cp, mkdir, mkdtemp, readdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import JSZip from 'jszip'

const root = fileURLToPath(new URL('../',import.meta.url))
const output = join(root,'brand-guide')
const full = process.argv.includes('--full')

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
    await cp(join(root,'node_modules/@fontsource'),join(temp,'node_modules/@fontsource'),{recursive:true})
    run('build.mjs',...(full?[]:['--still']))
    run('logo-options/build.mjs')
    run('brand-guide/build.mjs')
    const guide = `grottocenter-v1-${lang}.pdf`
    for (const f of [guide,`preview-${lang}.png`,`palette-${lang}.png`])
      await cp(join(temp,'brand-guide',f),join(output,f))
    if (full) {
      run('visual-language/build.mjs')
      const zip = new JSZip()
      zip.file(guide,await readFile(join(output,guide)))
      for (const file of ['poster-descent.pdf','poster-survey.pdf','workshop.pptx','title.png','opening.mp4',
        'visual-language/proof.pdf','visual-language/workshop.pdf','logo-options/usage.pdf','logo-options/partner-options.pdf'])
        zip.file(file,await readFile(join(temp,file)))
      for (const [file,body] of Object.entries(credits(lang))) zip.file(file,body)
      zip.file('visual-language/icon-notices.txt',await readFile(join(root,'visual-language/icon-notices.txt')))
      await writeFile(join(output,`grottocenter-review-${lang}.zip`),await zip.generateAsync({type:'nodebuffer'}))
    }
  } finally {
    if (!process.env.KEEP_REVIEW_BUILD) await rm(temp,{recursive:true,force:true})
  }
}
for (const lang of ['fr','en']) await build(lang)
