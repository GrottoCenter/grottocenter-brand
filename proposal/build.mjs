import { checkPosterFooters } from './poster-footer.mjs'
import { lang, campaign } from './language.mjs'
import { writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import { guide, poster, video } from './layout.mjs'
import { makeDeck } from './deck.mjs'
import { colourVariables } from './palette.mjs'
import { makeWordmarks } from './identity.mjs'
import survey from './survey.mjs'

await writeFile('assets/survey.svg',survey())
await makeWordmarks()
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH})
const page = await browser.newPage({viewport:{width:1920,height:1080}})
const base = pathToFileURL(process.cwd() + '/').href

async function load(body, size, title, language=lang) {
  await page.setContent(`<!doctype html><html lang="${language}"><head>
    <meta charset="utf-8"><base href="${base}"><title>${title}</title>
    <link rel="stylesheet" href="layout.css">
    <style>:root{${colourVariables}} @page{size:${size};margin:0}</style></head><body>${body}</body></html>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    if (document.querySelector('.mark') && !document.fonts.check('700 52px Figtree')) {
      throw Error('Figtree Bold did not load')
    }
    await Promise.all([...document.images].map(img => img.decode()))
    const overflow = [...document.querySelectorAll('section, .frame, .mark')].filter(s =>
      s.scrollHeight > s.clientHeight+1 || s.scrollWidth > s.clientWidth+1)
    if (overflow.length) throw Error('Overflow in ' + overflow.map(s=>[s.innerText.slice(0,65),s.scrollHeight,s.scrollWidth]))
  })
}
async function pdf(path) {
  await page.pdf({path, printBackground:true, preferCSSPageSize:true, tagged:true})
}
async function png(selector) {
  const data = await page.locator(selector).screenshot({omitBackground:true})
  return 'data:image/png;base64,' + data.toString('base64')
}
async function renderTitle() {
  await load(video, '1920px 1080px', campaign.tutorial)
  await page.screenshot({path:'title.png'})
  if (process.argv.includes('--still')) return
  const ffmpeg = spawn('ffmpeg', ['-loglevel','error','-y','-f','image2pipe',
    '-framerate','25','-i','pipe:0','-vf','tpad=stop_mode=clone:stop=99',
    '-c:v','libx264','-threads','4','-pix_fmt','yuv420p','-crf','16','-movflags','+faststart',
    'opening.mp4'], {stdio:['pipe','ignore','inherit'], windowsHide:true})
  const done = once(ffmpeg,'close')
  for (let frame=0; frame<=25; frame++) {
    await page.evaluate(t => {
      const ease = (start,end) => 1-(1-Math.max(0, Math.min(1,(t-start)/(end-start))))**3
      const style = s => document.querySelector(s).style
      style('.fall').transform = 'scaleY('+ease(0,.95)+')'
      style('.stroke').transform = 'scaleX('+ease(.08,.72)+')'
      style('h1').opacity = ease(.18,1)
      style('h1').transform = 'translateY('+18*(1-ease(.18,1))+'px)'
    },frame/25)
    const data = await page.screenshot()
    if (!ffmpeg.stdin.write(data)) await once(ffmpeg.stdin, 'drain')
  }
  ffmpeg.stdin.end()
  const [code] = await done
  if (code !== 0) throw Error('FFmpeg failed')
}

try {
  // Give the render page the same local origin as the assets.
  await page.goto(base + 'package.json')
  const logos = {}
  for (const file of ['assets/grottocenter-horizontal', 'logo-options/banner-fr']) {
    await load(`<img src="${file}.svg" style="width:2400px">`, '2400px 600px', 'Grottocenter')
    const img = page.locator('img')
    const {width,height} = await img.boundingBox()
    logos[file] = {path:file+'.png',ratio:width/height}
    await img.screenshot({path:file+'.png',omitBackground:true})
  }
  if (!process.env.GROTTO_REVIEW_LANG) {
    await load(guide, '1440px 900px', 'Grottocenter and Wikicaves — First proposal', 'en')
    await pdf('direction.pdf')
  }
  for (const usePlan of [false,true]) {
    await load(poster(usePlan), '297mm 420mm', 'Grottocenter — '+campaign.title)
    await page.evaluate(checkPosterFooters)
    await pdf(usePlan ? 'poster-survey.pdf' : 'poster-descent.pdf')
  }
  const qr = await page.locator('.qr').innerHTML()
  await load(`<div id="qr" style="width:640px;background:white">${qr}</div>
    <img id="plan" src="data:image/svg+xml,${encodeURIComponent(survey({slide:true}))}" style="width:1280px;height:1520px">`,
    '1920px 1080px', 'Workshop assets')
  await makeDeck(logos['logo-options/banner-fr'],await png('#plan'),await png('#qr'),logos['assets/grottocenter-horizontal'])
  await renderTitle()
} finally {
  await browser.close()
}
