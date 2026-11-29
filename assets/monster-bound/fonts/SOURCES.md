# Existing website fonts and WOFF2 conversion

WOFF2 files created 2026-11-29 by compressing the existing TTF files with fontello/wawoff2 2.0.1 (Google WOFF2 codec compiled to WebAssembly): https://github.com/fontello/wawoff2 . No glyph subsetting, new typeface design or AI generation. Original TTFs remain as fallbacks.

- Cinzel Decorative Bold: Natanael Gama, copyright 2012, Reserved Font Name Cinzel, SIL OFL 1.1. Existing licence: OFL-CinzelDecorative.txt. Original distribution: https://github.com/google/fonts/tree/main/ofl/cinzeldecorative . Existing game source record: assets/fonts/cinzel_decorative/SOURCES.md in godot-monster-bound.
- Noto Serif Regular and Bold: existing files identify copyright 2012 Google Inc., designer Monotype Design Team, SIL OFL 1.1. The copyright and licence are preserved in the font metadata and OFL-NotoSerif.txt. Project: https://github.com/notofonts/noto-fonts . These are conversions of the already-shipped TTFs; no claim is made that their hashes match a current upstream release.

The OFL-NotoSerif.txt file combines the copyright recorded in these existing Noto font files with the standard SIL OFL 1.1 text already distributed alongside Cinzel.

| File | Bytes | SHA-256 |
| --- | --- | --- |
| CinzelDecorative-Bold.ttf | 62300 | e854e68a388aa50d742a4415c1ae5c17a617ef7956c95a70021d0a4a44f20518 |
| CinzelDecorative-Bold.woff2 | 22548 | 92bc2c6848def75467474d693f8c959d985ffcdb1842a8c951ffb9d648170e70 |
| NotoSerif-Regular.ttf | 246740 | 1e65d9bbb6864fd4a32b96a8f0de3739b667c9eac793ec2d6d00bab7adb5a965 |
| NotoSerif-Regular.woff2 | 98748 | c245aaeea231ba607b27a0fa2b2a7044e4769e96e5cf8c24cbe95ea8478fe532 |
| NotoSerif-Bold.ttf | 247892 | d245c6187216b7e2f943431525beb29a22c2141dd1c9e4a9de14f3899e6ab699 |
| NotoSerif-Bold.woff2 | 101576 | 1f8dabea270b9812215e6e880fae6e016e3ff068f887980b364b640a906d7799 |
