# Pixel Gambit

The Pixel Gambit website, served by GitHub Pages at https://pixelgambit.co.za/ (the repository is still pixelgambit/pixelgambit.github.io; the old github.io address redirects).

- `index.html`: home page listing every app and game (Monster Bound out now on Google Play, Fastline in testing)
- `fastline/`: Fastline tester page, in Fastline's own wood look (`fastline/fastline.css`, loaded after `mb.css`; light maple, dark walnut following the visitor's setting)
- `fastline/privacy/`: Fastline privacy policy (use this URL in the Play listing)
- `monster-bound/`: Monster Bound game page (out on Google Play since 2026-12-14)
- `monster-bound/run-report/`: Learn from every run, reading the run report and Records
- `monster-bound/how-to-play/`: Classic rules, worked binding example and the Special Arsenal rules
- `monster-bound/screenshots/`: gameplay screenshots and full-size viewer
- `monster-bound/news/`: full development updates and previews
- `monster-bound/privacy/`: Monster Bound privacy policy
- `about/` and `contact/`: who we are, and how to reach us (email, Discord, YouTube, what to put in a bug report)

## AdSense

- The AdSense script (`adsbygoogle.js`, ca-pub-9483376890601243) goes only on pages with real content of our own: home, About, the Monster Bound and Fastline pages and the guides. It is deliberately left off the privacy policies, Contact, 404, Gallery and Screenshots, which are policy text or mostly images, because ads on pages without publisher content count against the site in AdSense review.
- AdSense turned the site down for "low-value content" on 13 Dec 2026. The home page now links every guide (`#guides`) with a summary, so a reviewer starting there finds the long-form pages. New articles should be linked from that section too.

Monster Bound pages point to the store page https://play.google.com/store/apps/details?id=com.pixelgambit.monsterbound (launched 2026-12-14). Fastline still points testers at the Google Group: https://groups.google.com/g/pixelgambit-testers

Plain HTML and CSS, no build step.

## SEO upkeep

- robots.txt advertises sitemap.xml. Add or remove sitemap URLs when public pages change. Use the canonical HTTPS directory URLs and accurate modification dates only if maintaining lastmod.
- Keep page titles, descriptions, canonical URLs, sharing metadata and JSON-LD consistent with visible content. Update the Monster Bound testing copy and structured data together when its release status changes.
- Do not add fabricated ratings or reviews to satisfy app rich-result requirements.
- Screenshots are real in-game screens with the official look (Vintage deck, blue back, Green Felt, tips and hints off; see assets/monster-bound/OPTIMIZATION.md). Screenshots use responsive WebP with JPG fallback. Fonts use WOFF2 with TTF fallback. Keep the asset source/licence/hash records alongside regenerated files.
- After publishing SEO changes, submit the sitemap in Search Console, inspect the page URL, and test the deployed page with Google's Rich Results Test and PageSpeed Insights.

## Visitor experience upkeep

- Monster Bound is out on Google Play (2026-12-14). The home page's #join section (id kept so old links and the old signup QR still land there) is now "Get Monster Bound on Google Play": status note, the official badge, a desktop QR to the store page (assets/monster-bound/play-qr.svg) and a thank-you to testers. The tester steps, install help and copy-signup-link tools were removed. Fastline still has its own tester steps.
- News from the table keeps one latest-update preview under #next; full dated articles live at monster-bound/news/. Keep homepage previews current when adding news. Add actual artwork previews when supplied for public sharing, with the artist's credit/link, a WIP label, caption, date and source record. No placeholder artwork is shipped.
- Gallery links must work without JavaScript. New screenshots also need full-size WebP/JPG sources, alt text and captions for the optional viewer.
- enhancements.js handles the mobile bar (now "Get it", linking to the store page), gallery and on-demand trailer. mb.js handles reveals, sticky-header clearance, the Top button and the mobile Explore menu. Reduced motion must not disable visitor tools.
- YouTube and Discord links open new tabs with rel=noopener. The embedded trailer loads only after the visitor presses Play.

- The desktop QR on the Monster Bound home (play-qr.svg) encodes the store page and was verified by decoding it. The copy-signup-link script in enhancements.js now finds no field and does nothing; the old signup-qr.svg is unused.

- The shared social banner is the main Monster Bound hero. Keep its accessible H1, responsive preload/source sizes and phone crop aligned when replacing it. Banner source credits/hashes are in assets/monster-bound/banner-SOURCES.md. YouTube uses a separate 2560x1440 canvas with centered safe-area text.

### Artwork gallery and footer links

- Monster Bound's artwork gallery lives at monster-bound/gallery/index.html. It collects every approved WIP artwork currently published on the news page, with Roger Hutton's credit and full-size viewing. Add approved future artwork to both locations and the gallery ImageObject metadata/sitemap; record provenance in assets/monster-bound/wip/SOURCES.md.
- Header links include the gallery and Eric's Reddit profile on the homepage and Monster Bound pages. Shared sticky navigation measures its height for anchor clearance. The Top button jumps immediately to the page's H1.
- Every Monster Bound footer shows "Out now on Google Play" with Google's official badge (assets/social/google-play-badge.png), linked only to the store page, as Google's badge rules require. The header's green-dot link reads "Get it" and opens the store page. Donations use the existing in-game PayPal destination https://paypal.me/ericdekock1982 .

- The get-the-game section follows the trailer. Card explanations use native details rows, with no JavaScript required to expand them.

- Keep the How to Play guide consistent with the game rules. Special Arsenal is in the released game (0.0.129, live on Google Play since 2026-12-14); its rules there must match `scripts/rules/arsenal.gd` and `scripts/ui/rules_text.gd` in the game repo. Update them together with the news copy whenever Arsenal changes. The homepage keeps only a brief gameplay introduction.
