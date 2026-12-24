// Review builds run each edition in its own process and output directory.
export const lang = process.env.GROTTO_REVIEW_LANG || 'fr'
if (!['fr','en'].includes(lang)) throw Error('Unsupported language: '+lang)
export const t = (fr,en) => lang === 'fr' ? fr : en
export const view = {
  plan:t('Vue en plan','Plan view'),
  profile:t('Vue en coupe','Profile view'),
  extended:t('Coupe développée','Extended profile'),
  projected:t('Coupe projetée','Projected profile')
}
export const campaign = {
  title:t('Partagez vos topos','Share your surveys'),
  question:t('Vous avez levé une topo ?','Have you surveyed a cave?'),
  action:t('Partagez votre travail.','Share your work.'),
  check:t('Avant de publier','Before publishing'),
  who:t('Qui a fait le relevé et quand ?','Who surveyed it and when?'),
  caption:t('Plan fictif, sans échelle','Fictional plan view, not to scale'),
  tutorial:t('Partager une topographie','Sharing a cave survey'),
  support:t('Avec le soutien de l’UIS et de la FSE','With support from UIS and FSE')
}
export const uses = {
  primary:t('Signature principale','Primary signature'),
  centred:t('Signature centrée','Centred signature'),
  horizontal:t('Logo horizontal','Horizontal logo'),
  stacked:t('Logo vertical','Stacked logo'),
  avatar:t('Avatar carré','Square avatar')
}
