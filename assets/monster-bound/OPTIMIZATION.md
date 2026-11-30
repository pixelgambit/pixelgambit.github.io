# Optimized website images

Created 2026-11-29 from the existing website JPGs. The seven gallery images are existing Monster Bound gameplay screenshots. Walnut is the existing photographed table texture. Original attribution remains in the game credits and website. No new artwork or AI-generated imagery was introduced.

Encoded with FFmpeg libwebp, quality 86. Gallery images have a full-size WebP and an 800-pixel-wide WebP; walnut has a full-size WebP. JPG originals remain for fallback and sharing previews.

| Source | Source SHA-256 | Output | Output SHA-256 |
| --- | --- | --- | --- |
| title.jpg | c47866391c659aef3fa9f3b196a4e7781a09a6135675d69acba2a4b5584d7fb3 | title.webp | 48615467e2200db64e88654bec37bc05d16a24500d7c0490034a97b2b54a214c |
| title.jpg | c47866391c659aef3fa9f3b196a4e7781a09a6135675d69acba2a4b5584d7fb3 | title-800.webp | ecaf70ee8b5642ee2700acd535043f07595d565903461e7165362ba47c05ad04 |
| room-of-four.jpg | d19a29fc6f5b53cc8b1fd924e1a008a228caf205ae30fc342d4960dfaab4e9c8 | room-of-four.webp | 4dd2aca8461cd7d205a71acda796cf2260760e2483087465b4db4c0ef3196658 |
| room-of-four.jpg | d19a29fc6f5b53cc8b1fd924e1a008a228caf205ae30fc342d4960dfaab4e9c8 | room-of-four-800.webp | 65fef723fd970f9b4d6fb51118a8f9e4a98013b0f9129d8d010ca4f39fbbb90e |
| card-viewer.jpg | 0469d30246186c909dfd19ef06c3089cb6189cdb7539a7303290595ccd466e40 | card-viewer.webp | 85080d22436f16ecd42638dbd84889656274f36179897be803bb46a02858f1eb |
| card-viewer.jpg | 0469d30246186c909dfd19ef06c3089cb6189cdb7539a7303290595ccd466e40 | card-viewer-800.webp | 5e583db5d314f6b44ba799b09ef1064654f566d9b731d3081f5e56e92b55661b |
| bound-weapon.jpg | afdc3cae1def13cf6d4a0224dc5f003d5b1528ea0affe14192a63231bdde3b08 | bound-weapon.webp | 9528cfd82f7cb69da0688023c9c6c95f9498a651c54236e9e40cd029ac8f93d7 |
| bound-weapon.jpg | afdc3cae1def13cf6d4a0224dc5f003d5b1528ea0affe14192a63231bdde3b08 | bound-weapon-800.webp | f7bea1614c7b08014a76f1c4202d52e05e9c3bca0b487ff6b9ae4ab8a85f6619 |
| victory.jpg | 671f460e8081e83166c762bbc8925bc4d853e6a2d0cc309d0fc7011f5042992f | victory.webp | b8a6a9b74b0a5b654ecf9ea02aee227127f511f817eabcec21a52a093225e137 |
| victory.jpg | 671f460e8081e83166c762bbc8925bc4d853e6a2d0cc309d0fc7011f5042992f | victory-800.webp | 23d00ace5bac06e62871c699686ac16a270301ff0e3326637a3947ce3675daeb |
| run-report.jpg | ec2480095dfa8422848ffc42e941b390992168616ad35e5d175f4cb0b8110baa | run-report.webp | 778090d9cbd8d8ef1c22c5c5d8b8020b426353792fc8be54b2b934cbd99016cc |
| run-report.jpg | ec2480095dfa8422848ffc42e941b390992168616ad35e5d175f4cb0b8110baa | run-report-800.webp | f77bc90a3c58b9852a70081beb05027c14735f299933bc777cad10370450c73c |
| settings.jpg | 24cbfa8819bb9d71d309b668fc658343df8082a23058e3d926dfde3f7c92589f | settings.webp | 4ba313f363465e03e1df285669c1282b841c551eb8599c9c9df53074ea6c809b |
| settings.jpg | 24cbfa8819bb9d71d309b668fc658343df8082a23058e3d926dfde3f7c92589f | settings-800.webp | 2fd1dd1511c042089044b598d4a5a4b925458131df41b85b7c439787b7a9e9cb |
| walnut.jpg | f9e8e97b13c97d5bf2ad2c08bfa6a9dd0c44daf7c0b58381e0fb873812d2a22e | walnut.webp | f5540ab1acddae98de2cc0cf49454a307ce197661f3f427c2d25deaf279c3e24 |

## Signup QR code

signup-qr.svg is a functional QR code, generated locally on 2026-11-29 with qrcode 1.5.4 (https://github.com/soldair/node-qrcode). Encodes exactly: https://pixelgambit.github.io/monster-bound/#join . Error correction Q, four-module white quiet zone, black modules on white, 180px square. It returns to the complete signup instructions rather than skipping group membership and opt-in. No remote QR service, tracker or runtime QR package is used. No artwork was generated. SHA-256: 4d3ff8b52da0fcb7ed63087e81f4f6508c22a91f1b37484c1d58f647fdb23f3a.

An independent jsQR 1.4.0 decoder read the same payload from a PNG encoded with the identical options. QR generation/decoding packages are temporary tooling outside this repository.

## Header icon

icon-header.png (72x72, shown at 36px inside a 1.5px gold ring in the Monster Bound pages' header, to match the 34px PG box beside it) is a tighter crop of icon.png (SHA-256 bdc953e9415ad44e2fe6cc8998b9dbe90759163d93455fe053a8cfa49222546c): the central 164x164 square (the letters span 134px of the 256px icon), masked to a circle at 4x size, then scaled down with FFmpeg (Lanczos). The MB letters then fill about the same share of their ring as PG does of its box. Made 2026-11-30; no other change to the lettering. SHA-256: c48f8ad9bd47e2919327ad8c4f3cc9e5479a04cd713d315681e8aaada016b2ba.
