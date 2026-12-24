import { readFileSync } from 'node:fs'
const photos = JSON.parse(readFileSync(new URL('../assets/community/photos.json', import.meta.url)))
const project = 'https://github.com/GrottoCenter/grottocenter-brand'
const emblem = 'https://commons.wikimedia.org/wiki/File:Logo_Grottocenter_vectoriel.svg'
const licence = 'https://creativecommons.org/licenses/by-sa/4.0/'

export function credits(lang) {
  const fr = lang === 'fr'
  const name = fr ? 'Contributeurs de Grottocenter' : 'Grottocenter contributors'
  const logo = fr
    ? '« Logo Grottocenter vectoriel » de Frederic Urien, 2015. SVG optimisé pour le site. Les contributeurs ont relié les deux « t » par une traverse droite, traduit le slogan et décliné les couleurs et les fonds.'
    : 'Grottocenter vector logo by Frederic Urien, 2015. SVG optimised for the site. Contributors joined the two t’s with a straight crossbar, translated the slogan and created colour and background variants.'
  const materials = fr
    ? `# Grottocenter · Relecture Wikicaves

La charte et les exemples sont des épreuves pour relecture. Le visuel de descente est une illustration fictive créée avec ImageGen. Le faisceau de la lampe a été corrigé.

Les textes, maquettes, illustrations originales et déclinaisons du logo sont sous CC BY-SA 4.0 pour les droits que détiennent les contributeurs. Conservez les crédits, les liens et la mention des modifications. Les documents provenant du site et leurs captures gardent la licence et les crédits indiqués sur chaque fiche.

Le symbole est crédité dans logo-options/CREDITS.txt. Les pictogrammes proviennent de grottocenter-front. Le « + » est le symbole AddCircle de Google Material Icons via Material UI. Les éléments tiers conservent leurs conditions. Les notices originales sont jointes dans visual-language/icon-notices.txt.`
    : `# Grottocenter · Wikicaves review

The guide and examples are review proofs. The fictional descent is an ImageGen illustration with a corrected headlamp beam.

Original texts, layouts, illustrations and logo variants use CC BY-SA 4.0 to the extent contributors hold the rights. Retain credits, links and change descriptions. Site documents and screenshots showing them keep the licence and credits on each record.

See logo-options/CREDITS.txt for the emblem. Icons come from grottocenter-front. The “+” is Google Material Icons’ AddCircle via Material UI. Third-party material retains its own terms. See visual-language/icon-notices.txt for original notices.`
  const community = fr
    ? 'Les scènes de club et de terrain sont des gravures fictives réalisées avec ImageGen. Sur l’affiche A, le fil orange relie le téléphone au commentaire en passant par la corde du puits. Il relie le crayon au document sur B, le téléphone au commentaire à la bifurcation sur C et la visée du télémètre à l’icône d’entrée sur D. Les six photographies documentaires des pages 9 à 11 conservent leur licence CC BY-SA 3.0. Aperçus fournis par Grottocenter, reproduits en JPEG au format de la page, sans recadrage ni retouche. Vérifiez les accords des personnes identifiables avant diffusion publique.'
    : 'The club and field scenes are fictional ImageGen illustrations. On poster A, the orange thread leads from the phone down the shaft to the comment above the laptop. It links the pencil to the document icon on B, the phone at the junction to the comment icon on C and the laser target to the entrance icon on D. The six documentary photographs on pages 9 to 11 retain their CC BY-SA 3.0 licence. Grottocenter previews are reproduced in JPEG at page size without cropping or retouching. Check consent for identifiable people before public distribution.'
  const records = photos.map(p=>`- [${p.title}](${p.source}) · ${p.author} · [CC BY-SA 3.0](${p.licence}) · ${p.file}`).join('\n')
  return {
    'RIGHTS.md': `${materials}\n\n${community}\n\n${records}\n\n${name} · CC BY-SA 4.0\n${licence}\n${project}\nhttps://github.com/GrottoCenter/grottocenter-front/tree/ef6bc7cc001c2e8a1097507b33ae494fdccac228/packages/web-app/src/assets/icons\n`,
    'logo-options/CREDITS.txt': `${logo}\n${emblem}\n${name} · CC BY-SA 4.0\n${licence}\n${project}\n`
  }
}
