# Monster Bound launch-day checklist

Website part done 2026-12-14 (launch day, 0.0.129 live in production). See the launch entry in CODEX_WEBSITE_HANDOFF.md. The old signup QR (`assets/monster-bound/signup-qr.svg`) is no longer used; `play-qr.svg` opens the store page. After pushing: resubmit the sitemap in Search Console and request indexing of /monster-bound/ and /monster-bound/news/.

Use this when Monster Bound leaves closed testing and goes live on Google Play. Written 2026-11-30 from every place that currently talks about testing. Fastline will need the same pass when it launches.

The store page will be: https://play.google.com/store/apps/details?id=com.pixelgambit.monsterbound

Before starting, confirm that the store page opens for someone who is **not** a tester (for example in a private browser window, signed out).

## Website (this repository)

Monster Bound page (`monster-bound/index.html`):
- [x] `<title>`, meta description, `og:description` and `twitter:description`: replace "Join the Monster Bound Google Play test" with a call to get the game.
- [x] Structured data (JSON-LD): the offer/description "Free Google Play test. Join the tester group and opt in before installing." becomes the store listing; add the store URL; keep it free.
- [x] Hero badges: replace "Testers wanted" (class `live`).
- [x] Hero button "Join the Android test" (`#hero-join`): becomes "Get it on Google Play" linking to the store page.
- [x] The whole "Test Monster Bound on Android" section (`#join`): the status note, "Need to come back later?" copy link and desktop QR code, the three steps, "Installed? Please stay in the test.", and "Can't install yet?" help. Replace with a short "Get the game" section, or remove.
- [x] The QR code (`assets/monster-bound/signup-qr.svg`) encodes the `#join` signup address. Regenerate it for the store page or remove it.
- [x] FAQ answers that mention the test or installation steps.
- [x] News: add a dated "Monster Bound is out" item. Keep or archive "Waiting for Google Play access?".
- [x] Header and mobile join bar: "Test" link and the "Join the Android test" bar (`.mb-mobile-join`).
- [x] Footer: "Join the test on Google Play / Join our Google Group first" with the "Join the testers group" button. Bring back the official Google Play badge (`assets/social/google-play-badge.png`) here, linked to the **store page** (Google's badge rules require that; never link the badge to the Google Group).
- [x] Keep the 4-suit and title animations; only the words change.

Other pages:
- [x] Home (`index.html`): meta description ("Join Pixel Gambit Google Play tests"), the intro ("join the test below"), the "Looking for testers" heading and Monster Bound's "Testers wanted" tag. Fastline may still be testing, so split the heading if needed.
- [x] Gallery (`monster-bound/gallery/index.html`): footer "Join the test on Google Play" and its button (same as the Monster Bound footer).
- [x] Privacy pages: no change needed unless the game itself changes what it stores or sends.
- [x] `sitemap.xml`: nothing to remove; resubmit in Search Console after the changes, and request indexing of the Monster Bound page.
- [x] Share image (`assets/monster-bound/share.jpg`): fine as is.
- [x] Bump `mb.css` / `mb.js` versions on every page if styles or scripts change.

## Outside the website

- [ ] **Google Play listing** (`store/` in the game repo): checked 2026-11-30, neither description mentions testing. Recheck if they have been edited since.
- [ ] **YouTube**: the trailer description ("Join the Android test" line, BECOME A TESTER steps, links to the Google Group and testing page). The tester version of the trailer ends with "Become a tester" (`store/trailer/README.md` in the game repo); consider a launch cut. Channel banner and links.
- [ ] **Testers Google Group** (pixelgambit-testers): email the testers that the test is finished and they are free to leave, with thanks. Update the welcome message (it tells people to opt in and stay installed). Decide whether the group stays open for Fastline.
- [ ] **Discord**: announce in #announcements; update #beta-info and the onboarding question "Are you in the closed beta?" and the Beta Tester role.
- [ ] **Reddit**: post the launch; update any pinned or profile text that mentions testing.
- [ ] **Game itself**: checked 2026-11-30, nothing a player sees mentions testing or a beta (only code comments). Recheck before building the launch release.
