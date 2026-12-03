# Pixel Gambit

The Pixel Gambit website, served by GitHub Pages at https://pixelgambit.co.za/ (the repository is still pixelgambit/pixelgambit.github.io; the old github.io address redirects).

- `index.html`: home page listing apps looking for testers
- `fastline/`: Fastline tester page, in Fastline's own wood look (`fastline/fastline.css`, loaded after `mb.css`; light maple, dark walnut following the visitor's setting)
- `fastline/privacy/`: Fastline privacy policy (use this URL in the Play listing)
- `monster-bound/`: Monster Bound game and tester page
- `monster-bound/how-to-play/`: Classic rules, worked binding example and the Special Arsenal rules
- `monster-bound/screenshots/`: gameplay screenshots and full-size viewer
- `monster-bound/news/`: full development updates and previews
- `monster-bound/privacy/`: Monster Bound privacy policy

Every page points testers at one Google Group: https://groups.google.com/g/pixelgambit-testers

Plain HTML and CSS, no build step.

## SEO upkeep

- robots.txt advertises sitemap.xml. Add or remove sitemap URLs when public pages change. Use the canonical HTTPS directory URLs and accurate modification dates only if maintaining lastmod.
- Keep page titles, descriptions, canonical URLs, sharing metadata and JSON-LD consistent with visible content. Update the Monster Bound testing copy and structured data together when its release status changes.
- Do not add fabricated ratings or reviews to satisfy app rich-result requirements.
- Screenshots are real in-game screens with the official look (Vintage deck, blue back, Green Felt, tips and hints off; see assets/monster-bound/OPTIMIZATION.md). Screenshots use responsive WebP with JPG fallback. Fonts use WOFF2 with TTF fallback. Keep the asset source/licence/hash records alongside regenerated files.
- After publishing SEO changes, submit the sitemap in Search Console, inspect the page URL, and test the deployed page with Google's Rich Results Test and PageSpeed Insights.

## Visitor experience upkeep

- The Android test has three installation steps. Keep delayed Google Group/Play access guidance near the steps and avoid a guaranteed waiting time. Keep the separate request to stay opted in and installed until the test is finished.
- News from the table keeps one latest-update preview under #next; full dated articles live at monster-bound/news/. Keep homepage previews current when adding news. Add actual artwork previews when supplied for public sharing, with the artist's credit/link, a WIP label, caption, date and source record. No placeholder artwork is shipped.
- Gallery links must work without JavaScript. New screenshots also need full-size WebP/JPG sources, alt text and captions for the optional viewer.
- enhancements.js handles the mobile join bar, gallery and on-demand trailer. mb.js handles reveals, sticky-header clearance, the Top button and the mobile Explore menu. Reduced motion must not disable visitor tools.
- YouTube and Discord links open new tabs with rel=noopener. The embedded trailer loads only after the visitor presses Play.

- Signup return controls copy the canonical production #join URL. Keep the readonly manual-copy fallback and desktop QR payload in sync if this route changes. The QR is a local SVG; see assets/monster-bound/OPTIMIZATION.md for generation and verification details.

- The shared social banner is the main Monster Bound hero. Keep its accessible H1, responsive preload/source sizes and phone crop aligned when replacing it. Banner source credits/hashes are in assets/monster-bound/banner-SOURCES.md. YouTube uses a separate 2560x1440 canvas with centered safe-area text.

### Artwork gallery and footer links

- Monster Bound's artwork gallery lives at monster-bound/gallery/index.html. It collects every approved WIP artwork currently published on the news page, with Roger Hutton's credit and full-size viewing. Add approved future artwork to both locations and the gallery ImageObject metadata/sitemap; record provenance in assets/monster-bound/wip/SOURCES.md.
- Header links include the gallery and Eric's Reddit profile on the homepage and Monster Bound pages. Shared sticky navigation measures its height for anchor clearance. The Top button jumps immediately to the page's H1.
- The game, gallery, screenshots and news footers link the Join the testers group button to https://groups.google.com/g/pixelgambit-testers as requested. Visitors must join the group before opting in. Donations use the existing in-game PayPal destination https://paypal.me/ericdekock1982 .

- Homepage signup follows the trailer. Keep the three installation steps visible; troubleshooting and return-link/QR tools live under Need help installing? (#test-help). Card explanations use native details rows, with no JavaScript required to expand them.

- Keep the How to Play guide consistent with the game rules. Special Arsenal is out in the test build (since 0.0.129, 2026-12-03); its rules there must match `scripts/rules/arsenal.gd` and `scripts/ui/rules_text.gd` in the game repo. Update them together with the news copy whenever Arsenal changes. The homepage keeps only a brief gameplay introduction.
