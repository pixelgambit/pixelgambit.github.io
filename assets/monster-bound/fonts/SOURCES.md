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
| NotoSerif-Regular.woff2 | 14380 | 545b865ad8d0b8961c1a5cbdf8b0a681a4ec8197ef9e217a79834fab53692213 |
| NotoSerif-Bold.ttf | 247892 | d245c6187216b7e2f943431525beb29a22c2141dd1c9e4a9de14f3899e6ab699 |
| NotoSerif-Bold.woff2 | 14868 | f09f566aeceaf8181a37a8bd7eaeb5c9ff02923977e840b972e2b8ca3597f525 |

## Noto Serif subset (2026-11-30)

The two Noto Serif WOFF2 files were remade from the TTFs above with subset-font 2.4.0 (HarfBuzz hb-subset, https://github.com/papandreou/subset-font), keeping only the characters the site can use: Basic Latin, Latin-1 Supplement, the Windows-1252 extras (OE/oe, S/s and Z/z with caron, Y diaeresis, florin, dotless i, circumflex, tilde), General Punctuation (U+2000-206F), euro, trade mark, arrows U+2190-2199, minus, the four card suits U+2660-2667 and U+FE0E. Kerning and other layout features are kept. Regular went from 98,748 to 14,380 bytes and Bold from 101,576 to 14,868 bytes.

Checked in a browser against the previous files: the Monster Bound page's whole text plus every special character measured exactly the same width (0% difference), each character matched, and kerning pairs (for example AV, To) were unchanged. The TTFs are unchanged and remain the full fallbacks. Noto Serif declares no Reserved Font Name (its name table only carries the Noto trademark notice), so a subset may keep its name under SIL OFL 1.1; the licence travels with it in OFL-NotoSerif.txt.

Cinzel Decorative was not subset: its licence reserves the name "Cinzel", and the saving would have been about 7 KB. Its WOFF2 is unchanged.

To redo: subset each TTF to the same character list with subset-font (targetFormat woff2) and re-run the width comparison. The tool was installed only in a temporary folder, never in this repository.
