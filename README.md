# Undercover HD User Interface Package

![HDContentSupport v1.2.4 Latest](https://img.shields.io/badge/HDContentSupport-v1.2.4%20Latest-2ea44f) ![HD Package Installer v1.2.2 Latest](https://img.shields.io/badge/HD%20Package%20Installer-v1.2.2%20Latest-2ea44f) ![NFS Undercover v1.0.0.1 Compatible](https://img.shields.io/badge/NFS%20Undercover-v1.0.0.1%20Compatible-0078d4)

High-definition user interface textures for **Need for Speed: Undercover (PC)**, reconstructed using vector-based techniques rather than AI upscaling. This package preserves the original interface's visual identity and intended on-screen proportions while improving clarity at modern resolutions.

> Versions above are the designated final project versions; downloadable releases are not yet published. The downloadable texture package will be published separately under GitHub Releases when the final release is ready.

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

## Interactive Vanilla / HD comparison

[**Open the interactive comparison gallery**](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/)

Drag the divider left or right to reveal Vanilla or HD textures for each matching interface section. Keyboard users can focus a divider and use the arrow keys. Both configurations use HD Content Support; these captures predate final versioning.

| Section | Compare |
| :--- | :--- |
| Startup warning | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#warning) |
| Title screen | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#title) |
| Save selection | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#save-select) |
| Profile loading dialog | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#profile) |
| Loading screen | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#loading) |
| Gameplay – Speedometer | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#speedometer) |
| Gameplay – Minimap | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#minimap) |
| Cars / Garage | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#garage) |
| GPS world map | [Open slider](https://gxbbykko.github.io/Undercover-HD-User-Interface-Package/#world-map) |

The gameplay captures differ in camera position, lighting and map orientation; the HUD detail comparisons focus on the interface artwork. The gallery also provides links to the individual images.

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
