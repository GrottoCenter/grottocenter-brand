import { t } from '../language.mjs'
import { addBadge } from '../poster-footer.mjs'

// Coordinates in the original 1836 × 856 engraving. The two screens show a fictional record.
export const journey = `<div class="journey">
  <img class="print" src="assets/community/sortie.png" alt="${t("Une spéléologue porte son kit jusqu’à la nuque, le casque suspendu sur le côté. Elle consulte avec son coéquipier la fiche du gouffre des Pins. Le fil orange part du téléphone, devient la corde du puits et remonte jusqu’à la bulle de commentaire au-dessus de l’ordinateur.", "A caver and her teammate check the Gouffre des Pins cave record. The orange thread leads from her phone down the shaft as a rope and back up to the comment bubble above the laptop.")}">
  <svg class="scene-overlay" viewBox="0 0 1836 856" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(469 457)">
      <image href="assets/grottocenter-horizontal.svg" x="4" y="4" width="66" height="9"/>
      <path d="M4 17H70" stroke="var(--brown)" stroke-width="1"/>
      <text x="37" y="32" text-anchor="middle" font-weight="700" font-size="14">Gouffre</text>
      <text x="37" y="47" text-anchor="middle" font-weight="700" font-size="14">des Pins</text>
      <image href="visual-language/entrance.svg" x="17" y="53" width="40" height="40"/>
      <path d="M5 98H69" stroke="var(--brown)" stroke-width="1"/>
      <text x="37" y="115" text-anchor="middle" font-weight="700" font-size="12.5">${t("Approche","Approach")}</text>
      <text x="35" y="134" text-anchor="middle" font-size="16">25 min</text>
    </g>
    <g transform="translate(1279 395)">
      <image href="assets/grottocenter-horizontal.svg" width="203" height="25"/>
      <text x="0" y="58" font-size="23" font-weight="700">Gouffre des Pins</text>
      <path d="M0 70H270" stroke="var(--brown)" stroke-width="1.5"/>
      <path d="M0 70H78" stroke="var(--orange)" stroke-width="5"/>
      <text x="0" y="97" font-weight="700" font-size="18">${t("Commentaires","Comments")}</text>
      <text x="0" y="124" font-size="17">${t("14 juin. Au pied du puits,","14 June. The low passage")}</text>
      <text x="0" y="147" font-size="17">${t("le passage bas était en eau.","below the pitch was flooded.")}</text>
    </g>
    <g stroke="var(--orange)" fill="none" stroke-width="5.2" stroke-linecap="round">
      <!-- The phone, the head of the pitch and the descender. -->
      <path d="M518 540.5 C548 540.5 529 511 559 491 C602 462 536 427 480 409 S456 383 479 368 C545 327 415 322 385 301 C348 275 456 264 422 209 S366 157 399 112 Q418 88 418 60 V5 Q418 -27 450 -27 H928 Q960 -27 960 5 V382"/>
      <!-- The lower strand clears the desk and connects to the comment. -->
      <path d="M960 482 V851 Q960 883 992 883 H1182 Q1214 883 1214 851 V773 C1214 707 1186 687 1186 632 S1224 547 1224 468 C1224 337 1238 235 1360 235"/>
    </g>
    <g transform="translate(1360 199) scale(1.15)">
      <path d="M9 0H82Q91 0 91 9V63Q91 72 82 72H32L0 101V9Q0 0 9 0Z" fill="var(--brown)"/>
      <path d="M17 19H49 M17 35H58 M17 51H46" stroke="var(--paper)" stroke-width="6"/>
      <g transform="translate(56 -23)">
        <circle cx="26" cy="26" r="25" fill="var(--paper)"/>
        <svg width="52" height="52">${addBadge}</svg>
      </g>
    </g>
  </svg>
</div>`
