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

## Vanilla vs HD Package

Both configurations use Undercover HD Content Support.
Only the installed texture package differs.

### Startup and Frontend

#### Startup Warning

| Vanilla | HD Package |
| :---: | :---: |
| [![Startup Warning - Vanilla](docs/images/warning-vanilla.png)](docs/images/warning-vanilla.png) | [![Startup Warning - HD Package](docs/images/warning-hd.png)](docs/images/warning-hd.png) |

#### Title Screen

| Vanilla | HD Package |
| :---: | :---: |
| [![Title Screen - Vanilla](docs/images/title-vanilla.png)](docs/images/title-vanilla.png) | [![Title Screen - HD Package](docs/images/title-hd.png)](docs/images/title-hd.png) |

#### Save Selection

| Vanilla | HD Package |
| :---: | :---: |
| [![Save Selection - Vanilla](docs/images/save-select-vanilla.png)](docs/images/save-select-vanilla.png) | [![Save Selection - HD Package](docs/images/save-select-hd.png)](docs/images/save-select-hd.png) |

#### Profile Loading Dialog

| Vanilla | HD Package |
| :---: | :---: |
| [![Profile Loading Dialog - Vanilla](docs/images/profile-vanilla.png)](docs/images/profile-vanilla.png) | [![Profile Loading Dialog - HD Package](docs/images/profile-hd.png)](docs/images/profile-hd.png) |

#### Loading Screen

| Vanilla | HD Package |
| :---: | :---: |
| [![Loading Screen - Vanilla](docs/images/loading-vanilla.png)](docs/images/loading-vanilla.png) | [![Loading Screen - HD Package](docs/images/loading-hd.png)](docs/images/loading-hd.png) |

### Gameplay HUD

#### Speedometer

| Vanilla | HD Package |
| :---: | :---: |
| [![Speedometer - Vanilla](docs/images/speedometer-vanilla.png)](docs/images/speedometer-vanilla.png) | [![Speedometer - HD Package](docs/images/speedometer-hd.png)](docs/images/speedometer-hd.png) |

#### Minimap

| Vanilla | HD Package |
| :---: | :---: |
| [![Minimap - Vanilla](docs/images/minimap-vanilla.png)](docs/images/minimap-vanilla.png) | [![Minimap - HD Package](docs/images/minimap-hd.png)](docs/images/minimap-hd.png) |

### Garage and Navigation

#### Cars / Garage

| Vanilla | HD Package |
| :---: | :---: |
| [![Cars / Garage - Vanilla](docs/images/garage-vanilla.png)](docs/images/garage-vanilla.png) | [![Cars / Garage - HD Package](docs/images/garage-hd.png)](docs/images/garage-hd.png) |

#### GPS World Map

| Vanilla | HD Package |
| :---: | :---: |
| [![GPS World Map - Vanilla](docs/images/world-map-vanilla.png)](docs/images/world-map-vanilla.png) | [![GPS World Map - HD Package](docs/images/world-map-hd.png)](docs/images/world-map-hd.png) |

> Click either screenshot to inspect its full resolution.

Gameplay captures may differ in camera position, lighting and map orientation.
The HUD comparisons focus on the reconstructed interface artwork.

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
