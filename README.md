# Undercover HD User Interface Package

High-definition user interface textures for **Need for Speed: Undercover (PC)**, reconstructed using vector-based techniques rather than AI upscaling. This package preserves the original interface's visual identity and intended on-screen proportions while improving clarity at modern resolutions.

> Repository preparation in progress. The downloadable texture package will be published separately under GitHub Releases when the final release is ready.

## Features

- Reconstructed fonts, HUD, speedometer and minimap artwork.
- Higher-resolution frontend, loading screens, controller prompts, manufacturer logos, vinyl thumbnails and map artwork.
- 33 native texture archives; no external texture replacement loader.
- Binary installation with an optional backup and an uninstallation workflow that restores the preserved files.

## Requirements

- Need for Speed: Undercover PC, supported 1.0.0.1 executable profile.
- [NFS Undercover FusionFix](https://github.com/ThirteenAG/WidescreenFixesPack/releases).
- [Undercover HD Content Support](https://github.com/Gxbbykko/UndercoverHDContentSupport).
- [Binary v2.8.3](https://github.com/SpeedReflect/Binary/releases) by MaxHwoy.
- The full HD package also needs sufficient native game memory. The development configuration used Large Address Aware and a 768 MiB native NFS_PP pool; the ASI and texture installer do not apply that executable configuration. See the [framework compatibility notes](https://github.com/Gxbbykko/UndercoverHDContentSupport/blob/main/docs/Compatibility.md).

## Comparison

Both configurations below use Undercover HD Content Support. Only the texture package differs.

| Original textures | HD textures |
| :---: | :---: |
| [![Original textures](Screenshots/Before.jpg)](Screenshots/Before.jpg) | [![HD textures](Screenshots/After.jpg)](Screenshots/After.jpg) |

## Installation and uninstallation

See [Installation.md](Installation.md) for the Binary workflow, backup behavior and restoration precautions. The repository source ZIP is not the complete texture package; use the eventual release asset instead.

## Project relationship

The texture package is optional artwork. The separate [HD Content Support framework](https://github.com/Gxbbykko/UndercoverHDContentSupport) can operate with original textures and does not depend on these archives. Independent texture authors are responsible for adapting and testing their own packages.

## Credits and license

- Electronic Arts / EA Black Box — original game and interface artwork.
- AeroWidescreen — HD Content Support methodology that informed the separate framework.
- ThirteenAG and FusionFix contributors — game fixes and compatibility.
- MaxHwoy — Binary.
- Gxbbykko — project development and HD interface reconstruction.

Project-owned code, installer scripts and documentation are licensed under [GNU GPL v3](LICENSE), version 3 only. Original game assets, trademarks and third-party material remain subject to their respective owners' rights and licenses; this repository does not grant rights to redistribute those materials. See [NOTICE.md](NOTICE.md).

This is an unofficial fan modification, not affiliated with Electronic Arts.
