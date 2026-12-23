# Grottocenter · Charte graphique / Brand guide v1

| Édition / Edition | PDF · 16 pages | Aperçu / Preview | ZIP |
|---|---|---|---|
| Français | [Charte graphique](grottocenter-v1-fr.pdf) | [Quatre pages](preview-fr.png) | [Dossier de relecture](grottocenter-review-fr.zip) |
| English | [Brand guide](grottocenter-v1-en.pdf) | [Four pages](preview-en.png) | [Review package](grottocenter-review-en.zip) |

**22 décembre 2026 · Relecture Wikicaves.** Chaque dossier réunit la charte A4 paysage, les affiches A3, les diapos d’atelier en PDF, le PowerPoint modifiable, les planches de présentation, les épreuves du logo et des partenariats, le générique et son image fixe. Les crédits et notices accompagnent les fichiers. Utilisez le sommaire de la page 2 et les liens de retour en pied de page.

**22 December 2026 · Wikicaves review.** Each package contains the A4 landscape guide, two A3 posters, the workshop PDF, an editable PowerPoint, the visual language proof, logo and partner proofs, the tutorial opening and its still frame. Credits and original notices accompany the files. Use the contents on page 2 and the return links in the footer.

Page 7 · [Palette et exemple d’atelier topo](palette-fr.png) · [Palette and survey workshop example](palette-en.png)

## Terminologie / Terminology

| Français | English |
|---|---|
| Vue en plan | Plan view |
| Vue en coupe | Profile view |
| Coupe développée | Extended profile |
| Coupe projetée | Projected profile |

## Review

The [previous mixed-language draft](archive/grottocenter-brand-guide-v1.pdf) is archived for comparison. Use the language-specific files above for review.

Pages 3–6 cover signatures and partner credits. Pages 7–8 cover colour and type. Pages 9–11 show the invitation to contribute. Pages 12–14 cover technical drawings, imagery and motion. Pages 15–16 cover reuse and credits.

For physical checks, use the original A3 posters in the chosen package, print page 2 of `logo-options/usage.pdf` at 100% and project `visual-language/workshop.pdf` at presentation size. Record any changes with the corresponding page number. Wikicaves approval and the [release checks](../../ROADMAP.md#before-release) remain open.

## Rebuild

From `proposal/`, follow the [browser and dependency setup](../README.md#editing-and-rebuilding). Use `npm run guide` to build both PDFs and previews. Run `npm run review` to regenerate the two complete packages, including both guides, with an H.264-capable browser and FFmpeg with libx264 on the system path. Use `CHROME_PATH` to select an installed browser. Check the Office font examples on systems without Arial and Arial Narrow.

[Review builds](review.mjs) isolate each language and regenerate the outlined signatures using the [site slogan](https://github.com/GrottoCenter/grottocenter-front/blob/18806c25136cab9a9f1ab06211ebd4f0f4b0e03b/packages/web-app/index.html). They leave the source studies and original logo kit intact. The [shared terms](../language.mjs), [guide pages](pages.mjs), [posters](../layout.mjs), [workshop slides](../visual-language/lessons.mjs) and [PowerPoint](../deck.mjs) supply the two editions. Both use the same [styles](guide.css) and [logo measurements](../logo-options/variants.mjs).
