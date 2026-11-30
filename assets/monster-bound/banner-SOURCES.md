# Monster Bound website and YouTube banner

Created 2026-11-30 by adapting the user's selected Reddit profile banner.

- Website: the same composition, with responsive WebP sizes, JPG fallback and a central mobile crop.
- YouTube: a 2560x1440 PNG with title and supporting text inside the central mobile-safe area; 3,149,766 bytes, below the 6 MB upload ceiling. The upload file remains in the local art output folder, not in the game build.
- Existing official Monster Bound title uses Cinzel Decorative Bold by Natanael Gama, SIL OFL 1.1.
- Classic Queen/King court artwork is based on Byron Knoll's public-domain playing cards. Card backs are from the game's existing Classic deck.
- Wood is the existing photographed Smoked Walnut Veneer by Jenelle van Heerden (Poly Haven), CC0 1.0.
- Supporting text uses the existing Noto Serif Bold, SIL OFL 1.1.
- Card stocks, standard suit geometry, shadows and layout are conventional drawing/compositing operations. No image-generation model, AI illustration or generative fill was used.

Source banner PNG SHA-256: 9641c8377765a6a1364e3b52ca0b886acc3a0c3bc25c326047ed93390882c3e9.

Detailed source records and reproducible PowerShell renderers are in the local art_outputs/monster-bound-reddit-profile-2026-11-30 folder. Original game provenance is recorded in branding/manifest.json, card_themes/classic/README.md, assets/fonts/cinzel_decorative/SOURCES.md and table_top_themes/real_surfaces/SOURCES.md in godot-monster-bound.

## Website output SHA-256

- banner.jpg: 5e109d3cac38d839275f42ef2643e27e8665ba429a7a8e41083cf84781ccb73c
- banner.webp: 50758c32f559c77dcccfef5dee51f1090b215b6786bc510ee85f3725a4f106b5
- banner-1000.webp: 0ce83fcbf1488b13be61dafce27bbc0fe60b4ccef75ea6f077c45cd6ce3839c7

## Phone banner (2026-11-30)

- banner-mobile.webp and banner-mobile.jpg, 1120x600: the same composition rendered by render-banner.ps1 without the six cards, cropped to x=440..1560 (monster-bound-website-mobile-1120x600.png, SHA-256 13bebda6dc8839ff00407c6722fdcb9d634e6424f932106a6f8b10df835c03a7), encoded with FFmpeg (WebP quality 82, JPG q 3). Served below 600px wide so the header shows no cards on phones.
- banner-mobile.webp: 7d8b6e2e08fe8bb508334bd418f48b5935ee82d96d6ad4666ea9e602569545fd
- banner-mobile.jpg: 71030bfeffc42c177458ab61865f19f015276e9bd7d919c35b0750992a24bcf4

## Share preview image (2026-11-30)

- share.jpg, 1200x630: the 2560x1440 YouTube banner (SHA-256 5152fe85fb0dea67449301d031ea41ce31bb8b067f6b5a41ac6f3d37a9bc9c64) cropped to 2560x1344 from y=48 and scaled with FFmpeg (Lanczos). Used as the og:image and twitter:image of the home page and the Monster Bound page. SHA-256: 8f1f6ce251a70a6a4ac3ac7af6e6e12b15f6f8fd243d32fbd1d1e3413323cef0.
