const project = 'https://github.com/GrottoCenter/grottocenter-brand'
const emblem = 'https://commons.wikimedia.org/wiki/File:Logo_Grottocenter_vectoriel.svg'
const licence = 'https://creativecommons.org/licenses/by-sa/4.0/'

export function credits(lang) {
  const fr = lang === 'fr'
  const name = fr ? 'Contributeurs de Grottocenter' : 'Grottocenter contributors'
  const logo = fr
    ? '« Logo Grottocenter vectoriel » de Frederic Urien, 2015. SVG optimisé pour le site. Les contributeurs ont adapté le lettrage, traduit le slogan et décliné les couleurs et les fonds.'
    : 'Grottocenter vector logo by Frederic Urien, 2015. SVG optimised for the site. Contributors adapted the lettering, translated the slogan and created colour and background variants.'
  const materials = fr
    ? `# Grottocenter · Relecture Wikicaves

La charte et les exemples sont des épreuves pour relecture. Le visuel de descente est une illustration fictive créée avec ImageGen. Le faisceau de la lampe a été corrigé. Les vues en plan et en coupe et la fiche d’équipement sont fictives. Les diapos montrent un recadrage avec des stations agrandies. Ces exemples ne doivent pas être utilisés sur le terrain.

Les textes, maquettes, illustrations originales et déclinaisons du logo sont sous CC BY-SA 4.0 pour les droits que détiennent les contributeurs. Conservez les crédits, les liens et la mention des modifications. Les documents provenant du site et leurs captures gardent la licence et les crédits indiqués sur chaque fiche.

Le symbole est crédité dans logo-options/CREDITS.txt. Les pictogrammes proviennent de grottocenter-front. Le « + » est le symbole AddCircle de Google Material Icons via Material UI. Les éléments tiers conservent leurs conditions. Les notices originales sont jointes dans visual-language/icon-notices.txt.`
    : `# Grottocenter · Wikicaves review

The guide and examples are review proofs. The fictional descent is an ImageGen illustration with a corrected headlamp beam. The plan view, profile view and rigging sheet are fictional. Slides show a crop with enlarged stations. Never use these examples for field rigging.

Original texts, layouts, illustrations and logo variants use CC BY-SA 4.0 to the extent contributors hold the rights. Retain credits, links and change descriptions. Site documents and screenshots showing them keep the licence and credits on each record.

See logo-options/CREDITS.txt for the emblem. Icons come from grottocenter-front. The “+” is Google Material Icons’ AddCircle via Material UI. Third-party material retains its own terms. See visual-language/icon-notices.txt for original notices.`
  return {
    'RIGHTS.md': `${materials}\n\n${name} · CC BY-SA 4.0\n${licence}\n${project}\nhttps://github.com/GrottoCenter/grottocenter-front/tree/ef6bc7cc001c2e8a1097507b33ae494fdccac228/packages/web-app/src/assets/icons\n`,
    'logo-options/CREDITS.txt': `${logo}\n${emblem}\n${name} · CC BY-SA 4.0\n${licence}\n${project}\n`
  }
}
