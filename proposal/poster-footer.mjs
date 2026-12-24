import QRCode from 'qrcode'
import { credit } from './identity.mjs'
import { t } from './language.mjs'
import { palette } from './palette.mjs'

const site = 'https://grottocenter.org/'
// Whole modules prevent thin gaps in viewers that rasterise SVG strokes separately.
const qr = await QRCode.toDataURL(site,{scale:24,margin:4,errorCorrectionLevel:'Q',color:{dark:'#'+palette.ink}})

// EntityCreationIcon in grottocenter-front pairs each entity SVG with Material AddCircle.
// The path is from @mui/icons-material 9.6.0. See visual-language/icon-notices.txt.
export const addBadge = `<svg class="add-badge" viewBox="0 0 24 24" fill="var(--orange)">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m5 11h-4v4h-2v-4H7v-2h4V7h2v4h4z"/>
  </svg>`
const addEntity = (type, file) => `<div class="${type}" aria-hidden="true">
  <img src="visual-language/${file}.svg" alt="">
  ${addBadge}
</div>`
export const addDocument = addEntity('document','bibliography')
export const addEntrance = addEntity('entrance','entrance')

export function posterFooter(question, action, icon = '') {
  return `<footer class="poster-footer">
    ${icon}
    <p>${question}<b>${action}</b></p>
    <div class="poster-source">
      <a href="${site}">grottocenter.org</a>
      <small>${credit}</small>
    </div>
    <div class="qr"><img width="100%" src="${qr}" alt="${t('Accéder à Grottocenter','Visit Grottocenter')}"></div>
  </footer>`
}

// Run in the browser at full A3 size, after images and fonts have loaded.
export function checkPosterFooters() {
  for (const footer of document.querySelectorAll('.poster-footer')) {
    const rect = selector => footer.querySelector(selector).getBoundingClientRect()
    const { top, bottom } = footer.getBoundingClientRect()
    const copy = rect('p'), source = rect('.poster-source'), code = rect('.qr')
    const icon = footer.querySelector(':scope > :is(.document,.entrance,.comment)')
    if (icon) {
      const box = icon.getBoundingClientRect()
      const badge = rect('.add-badge')
      if (Math.abs((badge.top + box.bottom - copy.top - copy.bottom) / 2) > 3 || badge.right > copy.left - 10)
        throw Error('Check poster icon alignment: ' + footer.innerText)
    }
    if (copy.right > source.left - 20 || source.right > code.left - 20 ||
        [copy,source,code].some(box => box.top < top+8 || box.bottom > bottom-8) ||
        rect('small').top < rect('a').bottom ||
        footer.scrollWidth > footer.clientWidth + 1)
      throw Error('Check poster footer spacing: ' + footer.innerText)
  }
}
