# Optimized website images

Gallery screenshots retaken 2026-12-03 from the game's main branch (0.0.130, the build in Play closed testing). All are real in-game screens rendered by Godot 4.7.2 at 1920x1080 with the official look: Vintage deck, blue back, Green Felt (title on Dark Wood), tips and hints off, release look (no debug label), saves off. Gameplay shots are AI-played runs stopped at the moment (`--ai --pose=...`). Six come from the game repository's official set (`screenshots/play-store/phone/`, taken 2026-12-03; no visual code has changed since); the title (showing v0.0.130) and the three Special Arsenal shots (`--mods=arsenal`, seed 2: `--pose=special-store`, `--pose=aim`, `--pose=pack`) were rendered fresh. No new artwork or AI-generated imagery.

`boss-weapon-or-fists.jpg` (not shown on a page) is the official set's 01 at 1600x900.

Encoded with FFmpeg: Lanczos scale to 1600x900 (JPG -q:v 2, WebP quality 86) and 800x450 WebP. Walnut is the existing photographed table texture (2026-11-29).

| Source | Source SHA-256 | Output | Output SHA-256 |
| --- | --- | --- | --- |
| build/os/title/shot_001.png | 54e068715dce2072742649cfd82899687bb9c446a16e773adf9313fe42cfc8f0 | title.jpg | 19f6344e30af40247e796a43e6661a38b7683ebdae338fd2b093052d3b4393bf |
| build/os/title/shot_001.png | 54e068715dce2072742649cfd82899687bb9c446a16e773adf9313fe42cfc8f0 | title.webp | 20426db6c8975855641274d01e324ed7aae3c273304600c1021589f423d430d3 |
| build/os/title/shot_001.png | 54e068715dce2072742649cfd82899687bb9c446a16e773adf9313fe42cfc8f0 | title-800.webp | 1aee7b5f7da79f629b4c7c0709c212d832dc6c26618ea884bf019c9b5ec0a458 |
| 02-a-room-of-four.png | 88712684fe35f5b256ee67041b17f00fd96c24886ba4be7000045a479235a43c | room-of-four.jpg | 76c1aaaec6b601d276e862f0f5ff0bb03c151a69468dd3889dae1a8ec9175599 |
| 02-a-room-of-four.png | 88712684fe35f5b256ee67041b17f00fd96c24886ba4be7000045a479235a43c | room-of-four.webp | 13a22b58bb2d1bf6062217f99612c68248310ea8aafb6e244edef52a8d42da9d |
| 02-a-room-of-four.png | 88712684fe35f5b256ee67041b17f00fd96c24886ba4be7000045a479235a43c | room-of-four-800.webp | 3149a0e7bd475d6f03b452c9d2d6b4e2690b48c3fe89bf90919fff0f757aa37b |
| 03-card-viewer.png | c3db44879f0af9f1cd9b99872af4cb347f969165eceff941152e6cfef9f27cfd | card-viewer.jpg | 4a5077b53119449ccf7246c1a869dfecfe00a679ad4947087a16baf32cfb35be |
| 03-card-viewer.png | c3db44879f0af9f1cd9b99872af4cb347f969165eceff941152e6cfef9f27cfd | card-viewer.webp | 970cfb19658bee88d78d2307042740b161325492ecdecea156b37cef50d05f6c |
| 03-card-viewer.png | c3db44879f0af9f1cd9b99872af4cb347f969165eceff941152e6cfef9f27cfd | card-viewer-800.webp | 73201eb946b12d3a65e4018d92ade1a762a88addafc16a3ec307aea9c47eeba3 |
| 04-bound-weapon-chain.png | 73d02d620cdb32b364e9068bd19df2169a0892cbae71418c0e841bb1fd6d4dae | bound-weapon.jpg | 752c1707bd5894a6cd466afe7b3558600028721da272c8c253f2f6e815ffb4b5 |
| 04-bound-weapon-chain.png | 73d02d620cdb32b364e9068bd19df2169a0892cbae71418c0e841bb1fd6d4dae | bound-weapon.webp | 107eb78365f19218a7835f16308b5185356e147a31d4626c7a4abfceea7b96ea |
| 04-bound-weapon-chain.png | 73d02d620cdb32b364e9068bd19df2169a0892cbae71418c0e841bb1fd6d4dae | bound-weapon-800.webp | acbf53dc3cc0c647913105bd727249948a22198b674df39af830e1bd9f4d698e |
| 05-victory.png | a7e8bea172f0f487c752e3f1a259f485f1f8c117f874553e39dba0fd3a8c6660 | victory.jpg | a26fc3af1413e7ed05c7efe06b04fa1f33e646f41ae14a6bc4453b2f634e757f |
| 05-victory.png | a7e8bea172f0f487c752e3f1a259f485f1f8c117f874553e39dba0fd3a8c6660 | victory.webp | ed80438c5ab3312a45fc019d7161b73e2c393bc42c2a34ed117d7183b2295ae8 |
| 05-victory.png | a7e8bea172f0f487c752e3f1a259f485f1f8c117f874553e39dba0fd3a8c6660 | victory-800.webp | d603621a02a06570ec1ddcd66b9d64e68e35f6dc1b7f284917ef2f311f9f40e6 |
| 06-run-report.png | 8d2dbced8229a6c1bbb2a88ee5b049f124ba4c92d9b491a1c1be34d26524f068 | run-report.jpg | 5f6f1ccc38b6fd6d2acc6a414b8b312735f1e0c454ba567a5ff25256dd9c3002 |
| 06-run-report.png | 8d2dbced8229a6c1bbb2a88ee5b049f124ba4c92d9b491a1c1be34d26524f068 | run-report.webp | 4be41566d6b15d33451e264033f9690d32f64e36ffd80e3c855e7b181bf149ea |
| 06-run-report.png | 8d2dbced8229a6c1bbb2a88ee5b049f124ba4c92d9b491a1c1be34d26524f068 | run-report-800.webp | aa659f3a8b582d4735b4523240238b35837689f6952095fce838ab496822dd53 |
| 08-settings.png | 2893cef2c59c861fecfa1be1235293954024a8ed4a6c22c0ef34731b542e80de | settings.jpg | f97c2c056a90115e926cb9c915c81d40e015d864975eb7076e31036a53371111 |
| 08-settings.png | 2893cef2c59c861fecfa1be1235293954024a8ed4a6c22c0ef34731b542e80de | settings.webp | e6f4cba65b3b6d486eaaf99f59aa8ade91aacc7bb273d2d641fb5a7bd65181f1 |
| 08-settings.png | 2893cef2c59c861fecfa1be1235293954024a8ed4a6c22c0ef34731b542e80de | settings-800.webp | e1939501f49b6185803c9f8448e59efebfe9a65a1492ab7d30ac46bd63c3d04d |
| build/os/store.png | b97320557e3ae4635b29517d77617a0e11599cbcca805c02f8e0dabfd8f7ef53 | arsenal-store.jpg | 9da3fa009f9ef2db5d83f6a78853711cf54102932536137f99ab0a0ecd84d32d |
| build/os/store.png | b97320557e3ae4635b29517d77617a0e11599cbcca805c02f8e0dabfd8f7ef53 | arsenal-store.webp | 5f5d4fc317051b4e2b4816aeeab1592170bf47beaf11f14bf6f6c39f2a409b39 |
| build/os/store.png | b97320557e3ae4635b29517d77617a0e11599cbcca805c02f8e0dabfd8f7ef53 | arsenal-store-800.webp | 60c0dc7fe29c88cc05f1e46ac26f0d4426bf7635a09908b887538fcf56ae4f30 |
| build/os/aim.png | 4c75ecc96b07bbc5168e8bbf98eb25471841cd26811e572797bce9dddffe90a5 | arsenal-crossbow.jpg | afc09eb9c146aad9338682bd6af21db9896cfeda5b2d5082f95d7b2c9ce6acea |
| build/os/aim.png | 4c75ecc96b07bbc5168e8bbf98eb25471841cd26811e572797bce9dddffe90a5 | arsenal-crossbow.webp | 2cb05ad8756b8cf60a3e45d8606767c3acdbf743916416c64108369a150a7c88 |
| build/os/aim.png | 4c75ecc96b07bbc5168e8bbf98eb25471841cd26811e572797bce9dddffe90a5 | arsenal-crossbow-800.webp | 45b713983225dcc9c2d83b6d4e2207e6283865728c5904fcbdc3ea47baf39ab8 |
| build/os/pack.png | f23c6d14eadcf94e8ebe299a71a27aa7bb7875c7b40f9e261047c41abc1f8e95 | arsenal-backpack.jpg | d715cf5b804ad4eca94bb84c158f05b618c17cc0da3372d6f06dff36183ca4f5 |
| build/os/pack.png | f23c6d14eadcf94e8ebe299a71a27aa7bb7875c7b40f9e261047c41abc1f8e95 | arsenal-backpack.webp | e27be13fb86866807af4bc733b80e965739523b4aa21013a5acc0139567053fb |
| build/os/pack.png | f23c6d14eadcf94e8ebe299a71a27aa7bb7875c7b40f9e261047c41abc1f8e95 | arsenal-backpack-800.webp | c03c93537df21aef0f95c9de6b3c7e1eb9ede51b62bd0f3d1c1d289cf125e3fa |
| walnut.jpg | f9e8e97b13c97d5bf2ad2c08bfa6a9dd0c44daf7c0b58381e0fb873812d2a22e | walnut.webp | f5540ab1acddae98de2cc0cf49454a307ce197661f3f427c2d25deaf279c3e24 |

## Signup QR code

signup-qr.svg is a functional QR code, generated locally on 2026-11-29 with qrcode 1.5.4 (https://github.com/soldair/node-qrcode). Encodes exactly: https://pixelgambit.github.io/monster-bound/#join . Error correction Q, four-module white quiet zone, black modules on white, 180px square. It returns to the complete signup instructions rather than skipping group membership and opt-in. No remote QR service, tracker or runtime QR package is used. No artwork was generated. SHA-256: 4d3ff8b52da0fcb7ed63087e81f4f6508c22a91f1b37484c1d58f647fdb23f3a.

An independent jsQR 1.4.0 decoder read the same payload from a PNG encoded with the identical options. QR generation/decoding packages are temporary tooling outside this repository.

## Header icon

icon-header.png (72x72, shown at 36px inside a 1.5px gold ring in the Monster Bound pages' header, to match the 34px PG box beside it) is a tighter crop of icon.png (SHA-256 bdc953e9415ad44e2fe6cc8998b9dbe90759163d93455fe053a8cfa49222546c): the central 164x164 square (the letters span 134px of the 256px icon), masked to a circle at 4x size, then scaled down with FFmpeg (Lanczos). The MB letters then fill about the same share of their ring as PG does of its box. Made 2026-11-30; no other change to the lettering. SHA-256: c48f8ad9bd47e2919327ad8c4f3cc9e5479a04cd713d315681e8aaada016b2ba.
