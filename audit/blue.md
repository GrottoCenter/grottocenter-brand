# Blue in the Grottocenter identity

**22 December 2026 · Review of the first blue treatment**

**Follow-up.** The [current proposal](../proposal/direction.pdf) keeps blue for web addresses and links. The checklist now has a brown caption and a closer view of the drawing. Red outline triangles replace the station rings, the north arrow uses dark ink and the dashed line uses deep orange. The sample deck sets both theme link colours to `#056598`. The video address is larger. The findings and measurements below describe the version before these changes. Links open the latest materials.

**Keep `#056598` as a small secondary accent.** It matches the lower bar of the [emblem](../proposal/assets/grottocenter.svg). The addresses benefit most. The blue caption on the checklist adds little, and the station rings need a different treatment if the illustration becomes a technical survey.

## Balance with the other colours

The ivory field and dark browns still define the design. In an HSV colour wheel, the blue sits at about 201° and the orange at 30°. This near-opposition helps separate the two accents. Their roles and placement matter more than matching their surface areas.

| Sample | Blue including mark | Blue outside mark | Vivid orange | Dark tones |
|---|---:|---:|---:|---:|
| [Descent poster](../proposal/poster-descent.pdf) | 0.37% | 0.32% | 0.38% | 39.9% |
| [Survey poster](../proposal/poster-survey.pdf) | 0.53% | 0.47% | 0.29% | 5.9% |
| [Workshop](../proposal/workshop.pptx) · Cover | 0.27% | 0.18% | 0.26% | 30.5% |
| Workshop · Checklist | 0.17% | 0.17% | 0.19% | 2.6% |
| Workshop · Closing | 0.71% | 0.61% | 0.04% | 6.9% |
| [Video at one second](../proposal/opening.mp4) | 0.18% | 0.09% | 0.64% | 33.7% |
| [Still title](../proposal/title.png) | 0.20% | 0.10% | 0.71% | 33.4% |

These are overlapping measurements of pixel area, not scores for visual attention. Compared with the [original compositions](palette.md), the dark share changed by less than 0.6 percentage point in every sample.

- **Descent poster and video.** The warm illustration draws the eye first. Blue gives the reader a second destination at the web address. Keep the rope orange and the main title brown.
- **Survey poster.** The strongest cool accent outside the footer is the series of blue rings. They help locate stations in the fictional drawing. The URL and the map already carry enough blue. A blue heading or large panel would give the map less room to stand out.
- **Workshop.** The closing slide has the largest share of blue because the address is the next action. That hierarchy works. On slide 2, the blue caption is explanatory text. Brown `#5D4037` would separate it from clickable text and raise its contrast on ivory from 5.87:1 to 8.64:1.
- **Emblem and association.** Keep green and red in the emblem. The Wikicaves website's `#34558A` and the emblem blue have only 1.18:1 contrast against each other. Avoid using them as two categories in a chart or as different states of the same control.

## Conventions and accessibility

| Use | Finding | Recommendation |
|---|---|---|
| Addresses on paper and white | Blue measures **5.87:1** and **6.32:1** respectively. Both exceed the 4.5:1 benchmark for regular text | Keep the current shade. Preserve the underline on links |
| Blue beside brown | Only 2.19:1 against ink and 1.47:1 against the lighter brown | Never rely on hue alone to identify an inline link. Avoid blue text on brown backgrounds |
| Blue rings and orange dashes | Blue against orange measures 2.34:1. The circles and dashes have distinct shapes on a white field. The orange itself measures only 2.70:1 against white | Retain shape cues. For an essential route on white, test `#E65100` at 3.79:1 and keep a white gap at the rings |
| Small screens | With a full slide scaled to 360 CSS px, the station outline is about 0.65 px wide. The video address scales to about 5.9 px in nominal type size | Use a closer crop for instruction and a larger address on the closing frame when mobile reading matters |

Blue underlined links follow a familiar convention, for example the [GOV.UK Design System](https://design-system.service.gov.uk/styles/links/). WCAG does not prescribe a specific blue. Its relevant criteria cover [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [essential graphical detail](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). A low ratio between two accents alone does not establish a failure. It matters which edges or distinctions the reader needs. [WCAG2ICT](https://www.w3.org/TR/wcag2ict-22/) explains application to non-web documents. This review covers colour and legibility only.

### A communication illustration and a technical map serve different purposes

The [2026 UIS symbol list](https://www.carto.net/neumann/caving/cave-symbols/uis_signatures_english.pdf) shows red outline triangles for main measuring points on page 1 and uses blue for water features on page 3. The [fictional plan](../proposal/assets/survey.svg) uses blue circles as an editorial device. Keep it explicitly illustrative. For a real cave map, preserve its legend and use the [UIS mapping reference](https://uis-speleo.org/index.php/mapping-symbols/) when standardising symbols. Keep brand styling in the surrounding captions and layout.

### PowerPoint handoff

The existing cover and closing links use explicit `#056598`, single underlines and the correct URL. The embedded Office theme still defines `hlink` as `#0563C1` and `folHlink` as `#954F72`. New links can therefore differ. Set the theme hyperlink colours when turning the sample into a reusable template. The video address is plain text, so leaving it without an underline is appropriate.

## Checks and scope

The comparison used paired exports of the original and revised posters at 144 dpi, all three slides rendered by PowerPoint at 1920 × 1080, the original-size title PNG and the decoded MP4 frame at one second. Both PDFs and both linked slides point to `https://grottocenter.org/`. The PowerPoint theme and run properties were inspected separately.

The [baseline method](palette.md#method-and-limits) defines orange and dark tones. Blue counts pixels with HSV hue 189–213°, saturation at least 60% and value at least 115/255. The outside-mark count excludes the upper-left 15% of width by 20% of height where the mark appears. The checklist has no emblem. Using a stricter 75% saturation and 145/255 value threshold shifts the blue shares by less than 0.03 percentage point. Rendering, antialiasing and compression can affect small features. Contrast values use the specified sRGB colours. Print, projector and physical phone tests remain open.
