# Pixel Gambit

The Pixel Gambit website, served by GitHub Pages at https://pixelgambit.github.io/.

- `index.html`: home page listing apps looking for testers
- `fastline/`: Fastline tester page
- `fastline/privacy/`: Fastline privacy policy (use this URL in the Play listing)
- `monster-bound/`: Monster Bound game and tester page
- `monster-bound/privacy/`: Monster Bound privacy policy

Every page points testers at one Google Group: https://groups.google.com/g/pixelgambit-testers

Plain HTML and CSS, no build step.

## SEO upkeep

- robots.txt advertises sitemap.xml. Add or remove sitemap URLs when public pages change. Use the canonical HTTPS directory URLs and accurate modification dates only if maintaining lastmod.
- Keep page titles, descriptions, canonical URLs, sharing metadata and JSON-LD consistent with visible content. Update the Monster Bound testing copy and structured data together when its release status changes.
- Do not add fabricated ratings or reviews to satisfy app rich-result requirements.
- Screenshots use responsive WebP with JPG fallback. Fonts use WOFF2 with TTF fallback. Keep the asset source/licence/hash records alongside regenerated files.
- After publishing SEO changes, submit the sitemap in Search Console, inspect the page URL, and test the deployed page with Google's Rich Results Test and PageSpeed Insights.
