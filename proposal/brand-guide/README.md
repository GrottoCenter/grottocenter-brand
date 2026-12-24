# Grottocenter · Charte graphique / Brand guide v1

| Édition / Edition | PDF · 19 pages | Aperçu / Preview | ZIP |
|---|---|---|---|
| Français | [Charte graphique](grottocenter-v1-fr.pdf) | [Quatre pages](preview-fr.png) | [Dossier de relecture](grottocenter-review-fr.zip) |
| English | [Brand guide](grottocenter-v1-en.pdf) | [Four pages](preview-en.png) | [Review package](grottocenter-review-en.zip) |

**24 décembre 2026 · Relecture Wikicaves.** Chaque dossier réunit la charte A4 paysage, les quatre affiches de club et l’affiche de la descente au format A3, les épreuves du logo et des partenariats, le générique et son image fixe. Les crédits et notices accompagnent les fichiers. Utilisez le sommaire de la page 2 et les liens de retour en pied de page.

**24 December 2026 · Wikicaves review.** Each package contains the A4 landscape guide, four A3 club posters and the A3 descent poster, logo and partner proofs, the tutorial opening and its still frame. Credits and original notices accompany the files. Use the contents on page 2 and the return links in the footer.

Page 7 · [Palette et exemple de sortie en club](palette-fr.png) · [Palette and club trip example](palette-en.png)

Page 8 · [La typographie en pratique](typography-fr.png) · [Typography in use](typography-en.png)

Page 9 · [Par les spéléos, pour les spéléos](grottocenter-v1-fr.pdf#page=9) · [By cavers, for cavers](grottocenter-v1-en.pdf#page=9)

Page 15 · [Quatre affiches de club A3](campaigns-fr.pdf) · [Four A3 club posters](campaigns-en.pdf)

Page 16 · [Le fil orange de la contribution](thread-fr.png) · [The orange thread of contribution](thread-en.png)

Page 17 · [Montrer le monde souterrain](imagery-fr.png) · [Showing the underground](imagery-en.png)

[Aperçu des affiches](affiches-fr.png) · [Poster overview](affiches-en.png) · [D’une sortie à l’autre A3](sortie-fr.pdf) · [From one trip to the next A3](sortie-en.pdf) · [Faites vivre vos archives A3](transmission-fr.pdf) · [Bring your archives to life A3](transmission-en.pdf) · [Un passage à préciser A3](ariane-fr.pdf) · [A tricky turn to describe A3](ariane-en.pdf) · [Exploration interclubs A3](exploration-fr.pdf) · [Exploring together A3](exploration-en.pdf)

[Illustrations et photographies / Artwork and photo credits](../assets/community/README.md)

## Review

The [previous mixed-language draft](archive/grottocenter-brand-guide-v1.pdf) is archived for comparison. Use the language-specific files above for review.

Pages 3–6 cover signatures and partner credits. Pages 7–8 cover colour and type. Pages 9–11 introduce the community through documentary photographs. Pages 12–13 show four illustrations, including a pair checking a cave record offline. Pages 14–15 cover tone of voice and four club posters. Page 16 shows how the orange thread leads from the shaft to the contribution icon on the descent poster. Page 17 covers documentary photography, illustration and AI imagery. Pages 18–19 cover reuse and credits. The English edition preserves original photographic titles for attribution.

For physical checks, use the original A3 posters in the chosen package and print page 2 of `logo-options/usage.pdf` at 100%. Record any changes with the corresponding page number. Wikicaves approval and the [release checks](../../ROADMAP.md#before-release) remain open.

## Rebuild

From `proposal/`, follow the [browser and dependency setup](../README.md#editing-and-rebuilding). Use `npm run guide` to build the guides, club posters and previews. After changes to the guide, campaigns, descent poster, partner proof or credits, `node brand-guide/review.mjs --refresh` updates both existing review archives and removes obsolete workshop and plan-view examples. Run `npm run review` to regenerate the two complete packages, including both guides, with an H.264-capable browser and FFmpeg with libx264 on the system path. Use `CHROME_PATH` to select an installed browser. Check the Office font examples on systems without Arial and Arial Narrow.

[Review builds](review.mjs) isolate each language and regenerate the outlined signatures using the [site slogan](https://github.com/GrottoCenter/grottocenter-front/blob/18806c25136cab9a9f1ab06211ebd4f0f4b0e03b/packages/web-app/index.html). They leave the source studies and original logo kit intact. The [shared terms](../language.mjs), [guide pages](pages.mjs), [posters](../layout.mjs), [shared footer](../poster-footer.mjs) and [campaigns](community.mjs) supply the two editions. Both use the same [styles](guide.css) and [logo measurements](../logo-options/variants.mjs).
