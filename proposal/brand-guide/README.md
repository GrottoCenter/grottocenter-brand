# Grottocenter brand guide v1

[Open the guide](grottocenter-brand-guide-v1.pdf) · [Four-page preview](preview.png) · [Roadmap](../../ROADMAP.md)

**22 December 2026 · For Wikicaves review.** The 16-page PDF uses A4 landscape pages. The guide is in English and the campaign examples are in French. Use the contents on page 2 and the return links in the footer.

| Pages | What to check | Source material |
|---|---|---|
| 3–6 | Select a signature, allow clear space and place the association credit. | [Logo kit](../logo-options/grottocenter-logos.zip), [size proof](../logo-options/usage.pdf), [partner layouts](../logo-options/partner-options.pdf) |
| 7–8 | Choose colours and type for the medium. | [Palette](../palette.mjs), [type and colour notes](../README.md#colour) |
| 9–11 | Follow the orange rope to the contribution badge. Compare the public poster and the workshop slide. | [A3 descent](../poster-descent.pdf), [A3 survey](../poster-survey.pdf), [grids](../visual-language/proof.pdf#page=2) |
| 12–14 | Check the survey key, match the sheet to the developed section and review the illustration and motion rules. | [Workshop](../visual-language/workshop.pdf), [illustration record](../assets/illustration.md), [title sequence](../opening.mp4) |
| 15–16 | Confirm the licence for each asset and keep credits with the export. | [Rights register](../../RIGHTS.md), [emblem credits](../logo-options/CREDITS.txt), [icon notices](../visual-language/icon-notices.txt) |

## Review

The PDF contains reduced examples. For physical checks, use the two original A3 posters, print page 2 of the size proof at 100% and project the workshop PDF at presentation size. Record any legibility or spacing changes with the corresponding page number. Wikicaves approval and the [release checks](../../ROADMAP.md#before-release) remain open.

## Rebuild

With the [proposal dependencies and browser](../README.md#editing-and-rebuilding) installed, run `npm run guide` from `proposal/`. The guide uses the checked-in assets and runs locally without FFmpeg. Use `CHROME_PATH` to select an installed Chromium browser. Arial and Arial Narrow are used for the Office example. Check those fonts when building on a different system.

[Page content](pages.mjs) imports the [logo measurements](../logo-options/variants.mjs), [posters](../layout.mjs) and [workshop slides](../visual-language/lessons.mjs). If you change the artwork, rebuild the affected source assets first. [Guide styles](guide.css) load after the shared proposal and workshop styles.

The [generator](build.mjs) checks images, type, internal targets and page boundaries before replacing the PDF and preview. It leaves the step 6 exports untouched.
