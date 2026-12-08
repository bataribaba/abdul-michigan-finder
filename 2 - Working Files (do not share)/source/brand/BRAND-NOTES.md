# Brand notes: Abdul for U.S. Senate

Captured 2026-12-07 from https://abdulforsenate.com/ in a real browser (computed styles and the site's own CSS custom properties). Plain fetches are blocked by the site, so every value below was read live in the browser.

## Logo

- File: `logo.svg` in this folder. Copied verbatim from the inline SVG in the site header (viewBox `0 0 363 56`).
- Wordmark "ABDUL [FOR US] SENATE". Navy `#233071` for ABDUL and SENATE, red `#D21214` for "FOR US".
- Not redrawn or altered. He does not make logos; this is the campaign's own mark.

## Colours (site CSS custom properties, `--wp--preset--color--*`)

| Name on site | Value | Use on their site |
|---|---|---|
| navy | `#121C50` | footer background, nav text |
| logo navy | `#233071` | logo |
| blue | `rgb(64,107,191)` `#406BBF` | accents |
| (most-used blue, computed) | `rgb(29,77,199)` `#1D4DC7` | donate band, buttons |
| royal (computed) | `rgb(37,57,163)` `#2539A3` | secondary blue |
| deep teal-navy (computed) | `rgb(19,44,69)` `#132C45` | dark sections |
| light-blue | `rgb(214,243,255)` `#D6F3FF` | light accents |
| eggshell | `rgb(252,244,237)` `#FCF4ED` | page background, footer text |
| sand (computed) | `rgb(246,231,214)` `#F6E7D6` | soft panels |
| red | `rgb(210,18,20)` `#D21214` | "FOR US", accents |
| black | `rgb(3,5,16)` `#030510` | body text on light |

## Fonts

- Body, buttons: `halyard-text` (weights 400, 500, 700). CSS var `--body-font`.
- Headings: `kensington` (700), a condensed bold display face. CSS var `--header-font`. The logo uses the same condensed style.
- Both are served by Adobe Fonts under the campaign's licence. They cannot be copied or self-hosted for this build.
- **Stand-ins (written down per the skill):** need an open-licence condensed bold display face for `kensington` and a grotesque for `halyard-text`, self-hosted. Chosen in the build notes once font files are available locally.

## Other

- Share image (og:image): `https://abdulforsenate.com/wp-content/uploads/2025/04/AES-Launch-Meta-1200x630-1-2.png` (not downloaded).
- Header: eggshell background, navy wordmark, "Menu" button. Donate overlay in `#1D4DC7` with white buttons.
- Hero photos are campaign photography. Not used: no confirmed credit (skill stage 6: no credit, no photo).
