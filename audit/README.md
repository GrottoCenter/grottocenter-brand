# Grottocenter and Wikicaves visual identity audit

**22 December 2026** · Working document · [Illustrated comparison in French](comparatif.pdf)

The homepage capture on page 1 shows a cropped, lightened [Topo du PJ55](https://grottocenter.org/ui/documents/15437) by Christophe Lavorel, SCASSE, 2011–2012, under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). See the [screenshot and document credits](../RIGHTS.md#site-surveys-and-screenshots) before reusing excerpts.

## What people can already recognise

The green arch, red disc and blue bar have connected Grottocenter and Wikicaves for over a decade. Each homepage pairs the symbol with a different view of the terrain. Grottocenter shows an underground survey while Wikicaves shows a surface map. Together they suggest a visual language unique to caving that works beyond screenshots of the application.

The main challenge is identifying **who is speaking**. The emblem stays the same while typography and background colours vary. Agree on the name to put beside it in each context before drawing new versions.

| Proposal | Evidence | First check |
|---|---|---|
| Keep the three-colour symbol on a light field | Both websites and the app’s documents share the drawing | Identify the approved master and its creator. Check small sizes and dark backgrounds |
| Use words to identify the sender | The emblem alone cannot distinguish the project from the association | Compare a general meeting invitation with a tutorial, each in isolation |
| Reuse brown and orange for the project | Both appear on the homepage, blog, icons and PDF exports | Test contrast on a projector and on paper |
| Use cave surveys as a recurring motif | They appear on the flyer, homepage and in a tutorial | Choose a credited drawing cleared for reuse and free of sensitive locations |

These proposals await review by Wikicaves. The sample covers public French-language material and a code snapshot. Private working files, PowerPoint masters, video projects and physical proofs were outside the review.

## 1. Symbol and names

The [2 January 2015 announcement](https://blog-fr.grottocenter.org/2015/01/grottocenter-change-de-logo.html) traces the change of logo to a November 2014 board decision. Its illustration, the [association homepage](https://fr.wikicaves.org/) and both production SVGs share three colours. The [association section][association] also uses the project component. No separate Wikicaves emblem appeared in this sample.

| Asset | File contents | Implication |
|---|---|---|
| [Interface mark](https://grottocenter.org/images/logo.svg) | 195.56 × 126.36 units, tight bounds, no `viewBox` | Preserve its aspect ratio in headers and titles |
| [Square mark](https://grottocenter.org/logo.svg) | 195.56 × 195.56, vertical `viewBox` origin at −34.6 | Built-in vertical padding makes the visible symbol smaller at equal box heights |
| [Interface name][gclogo] | “Grottocenter” typeset separately with inherited colour | A screenshot cannot provide a reproducible combined logo |

Both SVGs have the same three paths and attributes. Each production file matches the corresponding revision byte for byte. The arch is `#059865`, the disc `#9A140C` and the bar `#056598`. Neither file specifies clear space, a minimum size or an approved monochrome version.

**Suggested test.** Lead with Grottocenter for features and tutorials, Wikicaves for association business. Try “Grottocenter, a project of the Wikicaves association” with one emblem for joint presentations. The [site](https://grottocenter.org/) and the [blog](https://blog-fr.grottocenter.org/) already share the French line “Partager, comprendre et protéger le monde souterrain.” Use it when space permits. Give partners a separate strip and describe their actual roles.

## 2. What the V3 guide covers

The [API wiki](https://github.com/GrottoCenter/grottocenter-api/wiki) links to the [V3 guide](https://drive.google.com/file/d/1-La9UNdscrgZBrXQAgxeoud9g1dox9ga/view) by Fatima Machhouri and Lucas Gonçalves. The file dates from 9 February 2020. Its 15 pages cover colour, Roboto, interface components and two mockups. Pages 7–15 focus on screens. The guide leaves the association credit, poster layout and video graphics open.

| Role | 2020 guide, pp. 2–5 | 2026 observations |
|---|---|---|
| Headings | Blue `#36578C` | Wikicaves uses a similar `#34558A` for its name and rules. The project homepage uses dark lettering |
| Primary | Brown `#886759` | Brown `#5D4037` in the [theme][theme] and top bar |
| Accent | Orange `#FDA83C` | Orange `#F57C00` in the theme and blog |
| Warnings | Red `#AA2617` | An interface role separate from the emblem’s red disc |
| Backgrounds | Beige `#E5E1E0`, grey `#F0F0F0` | Grey `#F5F5F5` and white `#FFFFFF` in the theme, `#D7CCC8` behind homepage statistics |

Page 4 labels the brown swatch with the blue code `#36578C`. Page 10 gives `#795548` for important text and page 11 returns to `#886759` for buttons. The table therefore uses the labels on the page 2 palette.

## 3. Type, icons and illustration

| Source | Observed or declared choices | Implications |
|---|---|---|
| [Application][theme] | System stack including Segoe UI, Roboto, Helvetica Neue and Arial. Three main heading levels | Keep the hierarchy. The actual typeface depends on the device |
| [PDF sheets][pdfbrand] | Square mark, theme colours, [Noto Sans and multilingual variants][fonts] | Consider Noto Sans in a shared template. Check substitution on volunteers’ computers |
| [Wikicaves](https://fr.wikicaves.org/) | Condensed Oswald headings, Open Sans navigation and blue rules | Test a prominent Wikicaves name on association material |
| [French blog](https://blog-fr.grottocenter.org/) | Ubuntu headings, Merriweather / Georgia metadata and a `#3E2723` background | Dark brown and orange already connect the blog to the project |

The [icon directory][icons] contains **44 top-level SVGs**, 17 variants in `alternatives/` and 7 symbols in `cc/`. Its [specification][iconspec] describes a 100 × 100 canvas, rounded brown square, shadow, white drawing and orange detail. Of the 44 primary files, 42 contain the brown hex code and 31 contain the orange. Some map markers have different proportions. Counts measure file contents, not frequency of display or area covered.

**Trial selection.** Entrance, massif, caver and document can illustrate four topics without copying an entire interface. Test shadows and orange details at small sizes and in greyscale. Keep subject icons, map markers and licence symbols distinct.

The [homepage survey][header] sits faintly behind the name. On the Wikicaves site, the map backs the symbol alone. Record authorship, attribution and reuse terms for drawings and photographs. Review visible details before publication. The sample is too small to infer a photographic style.

## 4. Print, slides and video

| Material | Observations | Suggested treatment |
|---|---|---|
| [Flyer announced in 2014](https://blog-fr.grottocenter.org/2014/03/presentez-grottocenter-avec-ce-flayer.html) · [linked document](https://docs.google.com/document/d/1pHrWD1szjIhmCLLKnKuOnAaoZROPHSo7E1sTYI_gOVE/edit) | The available copy mentions 2015. Uppercase name over survey, statistics table, association objectives and partner logos on reverse | Keep the two roles distinct. Date figures, update links and simplify the partner strip |
| [GC.V3 poster, 2022 UIS proceedings](https://uis-speleo.org/wp-content/uploads/2022/09/ACTES_CONGRES_UIS_WEB_VOLUME_6.pdf#page=181) · vol. VI, printed p. 180, fig. 4 | Salmon background, midnight blue disc, Wikicaves at top, technologies and QR code below, prominent abbreviation | Keep one clear action. Spell out Grottocenter and separate partners from tools |
| [Account management, July 2026](https://blog-fr.grottocenter.org/2026/07/video-sur-la-gestion-de-son-compte-sur.html) · [video](https://youtu.be/ukqers2mzgA) | Pale diagonal shapes, centred emblem on title then top right. Grey lines fade | Base for title, list and closing layouts. Preserve contrast on all readable items |
| [Administration, November 2026](https://blog-fr.grottocenter.org/2026/11/fonctionnalites-accessibles-aux.html) · [video](https://youtu.be/eofJPw_ROu8) | Cave drawing, name, tagline and angled title. Presenter at lower right over screen recording | Reuse the survey idea, simplify the title and leave room for presenter and captions |
| [OpenStreetMap, December 2026](https://blog-fr.grottocenter.org/2026/12/open-street-map-dans-grottocenter.html) · [video](https://youtu.be/lRlaH-N3huA) | Dense map interface, small dialog and brown screen with emblem | Crop to the relevant area and test on a phone |

The review used three still previews per video, YouTube `hq1`, `hq2` and `hq3`. They show composition. Motion, timing, audio and captions remain unreviewed. Tutorial slides show actual use without identifying the authoring software, master or embedded fonts.

## 5. Colour contrast

Ratios use opaque sRGB values and `(lighter L + 0.05) / (darker L + 0.05)` after linearisation, rounded to two decimals. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) provides digital benchmarks of 4.5:1 for regular text and 3:1 for large text. Logotypes are exempt. Flat-colour measurements cannot predict projection, print or photographs.

| Text | Background | Ratio | Digital use |
|---|---|---:|---|
| White `#FFFFFF` | Brown `#5D4037` | 9.32:1 | Regular text |
| Off-white `#F5F5F5` | Brown `#5D4037` | 8.55:1 | Regular text |
| White `#FFFFFF` | Wikicaves blue `#34558A` | 7.47:1 | Regular text |
| Charcoal `#212121` | Orange `#F57C00` | 5.95:1 | Regular text |
| V3 brown `#886759` | V3 beige `#E5E1E0` | 3.92:1 | Large text only |
| Orange `#F57C00` | Brown `#5D4037` | 3.45:1 | Large text only |
| White `#FFFFFF` | Orange `#F57C00` | 2.70:1 | Insufficient even for large text |

Reversing foreground and background keeps the ratio. Try a brown heading on white with an orange rule, or charcoal lettering on an orange strip. Test text where it actually falls on a photograph or place it on a solid field.

## 6. Decisions before adoption

1. **Board review.** Confirm the master artwork, rights, credits, spelling of both names and partner attribution. Locate an editable recent presentation and general meeting document.
2. **Volunteer review.** Compare a 16:9 slide, A3 poster and 16:9 video title on one subject. Test project and association signatures. Ask an outsider to identify the sender, topic and next action.
3. **Before release.** Open the sources in PowerPoint and LibreOffice. Check accents and longer translations, project the slide, print the poster at full size and play the video on a phone. Record approved choices and exceptions.

## Method and sources

Public pages viewed on 22 December 2026 in French-language Chromium at 1,366 × 840 px. Web fonts are declared CSS families. Interface colours come from theme code, styles and screenshots. Historical colours come from the printed labels.

The technical reference is [commit `f6683a2` of 21 December 2026](https://github.com/GrottoCenter/grottocenter-front/commit/f6683a212ac6e028f4d0b096ababa0c363eb5b8b) on `origin/develop` at review time. The frontend is a reference only. The [French PDF](comparatif.pdf) contains comparison excerpts for review.

[association]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/pages/homepage/Association.jsx
[gclogo]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/components/common/GCLogo.jsx
[theme]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/conf/grottoTheme.js
[pdfbrand]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/pdf/shared/brand.js
[fonts]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/pdf/shared/fonts.js
[icons]: https://github.com/GrottoCenter/grottocenter-front/tree/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/assets/icons
[iconspec]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/assets/icons/README.md
[header]: https://github.com/GrottoCenter/grottocenter-front/blob/f6683a212ac6e028f4d0b096ababa0c363eb5b8b/packages/web-app/src/pages/homepage/Header.jsx
