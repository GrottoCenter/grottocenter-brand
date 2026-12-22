# Palette review · Grottocenter and Wikicaves

**22 December 2026 · Baseline review before the blue update**

The [revised proposal](../proposal/direction.pdf) uses the emblem’s blue `#056598` for addresses and links. It keeps the warm fields and the original three-colour emblem. The measurements and line comparison below document the earlier version. Sample links open the current files.

**Keep the warm palette. Give the orange line a darker variant when readers need to follow it.** The visual weight comes mainly from the illustration. An equal split between colours would work against the hierarchy already present in these layouts.

## What holds the identity together

The ivory field and dark lettering make the heading and the association credit easy to find. The orange rope in the illustration and the dashed line in the plan connect two very different images. Green and blue in the emblem stand out against the warm paper. The small red disc stays distinct from the orange accents because the two are separated in space.

For joint materials, keep the full-colour emblem on ivory or white and the existing credit under Grottocenter. Reuse the blue of the emblem sparingly. A large competing field of colour would reduce its prominence.

## How much weight does each composition carry?

| Rendered sample | Light | Midtone | Dark | Vivid orange¹ |
|---|---:|---:|---:|---:|
| [A · Descent poster](../proposal/poster-descent.pdf) | 46.8% | 13.1% | 40.1% | 0.52% |
| [B · Survey poster](../proposal/poster-survey.pdf) | 92.0% | 1.7% | 6.3% | 0.44% |
| [Workshop](../proposal/workshop.pptx) · Cover | 59.1% | 10.3% | 30.6% | 0.26% |
| Workshop · Checklist | 96.0% | 1.3% | 2.7% | 0.19% |
| Workshop · Closing | 91.5% | 1.0% | 7.5% | 0.04% |
| [Video](../proposal/opening.mp4) · First frame | 60.1% | 10.0% | 29.9% | 0.23% |
| Video · Settled title at 1 s | 55.5% | 10.8% | 33.8% | 0.64% |
| [Still title](../proposal/title.png) | 55.6% | 11.0% | 33.5% | 0.71% |

¹ Orange overlaps the three lightness bands. It includes the illustrated rope and caver. The percentages describe pixel area, not attention or a recommended quota. Values are rounded independently.

- **A feels dramatic.** The dark shaft frames the caver and leads into the action at the foot of the poster. Keep the heading and footer light. A dark footer would add weight to an already dense image.
- **B feels much lighter.** The white passage and ivory background are close in value. Brown walls carry the contour. The orange line becomes fragile as the graphic shrinks. Adding colour across the whole page would leave this local issue unresolved.
- **The deck and video have a useful rhythm.** The cover and title carry similar dark areas. The checklist clears space for reading. At a distance, enlarge the plan detail before adding a coloured background.

## Contrast by role

| Pair | Ratio | Decision |
|---|---:|---|
| Ink `#3E2723` on paper `#FAF6EE` | 12.82:1 | First choice for headings, copy and the association credit |
| Brown `#5D4037` on paper | 8.64:1 | Good for annotations and cave walls |
| Emblem blue `#056598` on paper / white | 5.87:1 / 6.32:1 | Suitable for web addresses, map symbols and small captions in the revision |
| Emblem blue on ink / brown | 2.19:1 / 1.47:1 | Use a light background for blue details |
| Ink against brown | 1.48:1 | Too close to separate adjacent areas or categories on their own. Use weight, space or a light divider |
| Paper against white | 1.08:1 | Keep the wall outline. The two fills alone cannot define the passage |
| Orange `#F57C00` on paper / white | 2.51:1 / 2.70:1 | Keep for punctuation, rules and decoration. Avoid for required detail or lettering on light fields |
| Deep orange `#E65100` on paper / white | 3.52:1 / 3.79:1 | Trial colour for an informative line on a light field. Keep regular text brown |
| Ink on orange `#F57C00` | 5.11:1 | Existing ink also works for a short label on solid orange |
| Charcoal `#212121` on orange `#F57C00` | 5.95:1 | Higher-contrast option for regular text on orange |

The weakest emblem component against ivory is the green arch at 3.43:1. Putting the mark directly on brown reduces the red disc to 1.10:1 against that background. Preserve a clear light area even on a dark cover. This is a recognition check. The WCAG text criterion exempts logotypes.

## A small change to test

![One passage comparing the current orange, the deeper orange and a thicker deep-orange line](survey-contrast.svg)

The original plan used a dashed four-unit line on **white** inside the passage. Orange 900, `#E65100`, already appears as the dark secondary shade in the [frontend theme](https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/conf/grottoTheme.js). The [current plan](../proposal/assets/survey.svg) uses that shade with distinct triangular station symbols.

For an explanatory slide, test the deeper colour at the existing weight first. At a slide width of 360 CSS pixels, the 5.12-inch drawing occupies about 138 pixels of the 13⅓-inch slide. A four-unit stroke in a 640-unit drawing then spans only **0.86 CSS px**. Eight units give **1.73 CSS px**. The thicker version was easier to follow in a reduced vector preview. At large sizes it competes with the station symbols. Prefer a closer crop or reserve the thicker line for small displays.

The campaign plan is illustrative. The darker line matters most when the path itself conveys information. A decorative orange full stop or rule can stay as it is.

## Method and limits

- The measurement includes the entire rendered surface, including photographs or drawings, lettering, QR codes and margins. Both PDF posters were rasterised with PyMuPDF at 144 dpi (1,684 × 2,383 px). Repeating at 72 dpi changed each poster’s dark share by less than half a percentage point.
- The three slides were exported by PowerPoint at 1,920 × 1,080. FFmpeg decoded frames 0, 12, 25 and 124 from the 25 fps opening. Frame 25 and the last frame agreed within 0.01 percentage point in each band. The PNG title was measured separately.
- For each sRGB pixel, linearise the channels and calculate relative luminance Y with weights 0.2126, 0.7152 and 0.0722. The descriptive bands correspond to CIE lightness L* below 40, 40 to below 80, and 80 or above, relative to reference white. The Y boundaries are (56/116)³ and (96/116)³. The orange estimate counts HSV hue 18–42°, saturation at least 75% and value at least 192/255. These are study choices. Antialiasing and compression affect small features.
- Contrast uses opaque source colours, (lighter Y + 0.05) / (darker Y + 0.05). The digital benchmarks are [WCAG 2.2 text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) (4.5:1 for regular text and 3:1 for large text), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) (3:1 for required graphical details against adjacent colours) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). A passing pair cannot guarantee legibility at very small sizes.
- This is a screen study. Check a printed A3 proof and the projected checklist before adoption. The comparison drawing is separate from the original artwork.
