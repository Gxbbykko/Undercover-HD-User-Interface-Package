# Undercover HD User Interface Package

![HDContentSupport v1.2.4.6 Final](https://img.shields.io/badge/HDContentSupport-v1.2.4.6%20Final-2ea44f) ![HD Package Installer v1.2.8 Latest](https://img.shields.io/badge/HD%20Package%20Installer-v1.2.8%20Latest-2ea44f) ![NFS Undercover v1.0.0.1 Compatible](https://img.shields.io/badge/NFS%20Undercover-v1.0.0.1%20Compatible-0078d4)

High-definition user interface textures for **Need for Speed: Undercover (PC)**, upscaled from the original texture exports using separate RGB and alpha processing. The final package preserves the original interface's visual identity and intended on-screen proportions while improving clarity at modern resolutions.

## Official downloads

[![Download HD Package Installer v1.2.8](https://img.shields.io/badge/GitHub-Download%20v1.2.8-24292E?style=for-the-badge&logo=github)](https://github.com/Gxbbykko/Undercover-HD-User-Interface-Package/releases/tag/v1.2.8)

[![Download HD Content Support v1.2.4.6 Final](https://img.shields.io/badge/Nexus%20Mods-Download%20HD%20Content%20Support-DA8E35?style=for-the-badge)](https://www.nexusmods.com/needforspeedundercover/mods/12)

The **v1.2.8** texture package is available on [GitHub Releases](https://github.com/Gxbbykko/Undercover-HD-User-Interface-Package/releases/tag/v1.2.8). Download the attached `UndercoverHDUI-BinariusInstaller-Release-Auto.zip` asset, not GitHub's automatically generated source code archive. **HD Content Support v1.2.4.6 Final** is distributed separately through Nexus Mods; it is not bundled with the texture installer.

## Features

- 4× standard UI textures and fonts, with a 2× policy for maps, dynamic artwork and selected oversized textures.
- Higher-resolution frontend, loading screens, Xbox/PlayStation/keyboard prompts, manufacturer logos, HUD and map artwork.
- 1,560 upgraded DDS occurrences (1,046 unique DDS hashes), rebuilt into 33 verified game archive/cache paths; no external texture replacement loader.
- Corrected APT and FEng glyph coordinates; synchronized DYNTEX streaming cache and 11 untouched original color-grading LUTs.
- Automated PowerShell installation, optional durable game-directory backup, verified uninstallation and recovery; manual Binarius User Mode installation remains available.

## Requirements

- Need for Speed: Undercover PC, supported 1.0.0.1 executable profile.
- [NFS Undercover FusionFix](https://github.com/ThirteenAG/WidescreenFixesPack/releases).
- [Undercover HD Content Support v1.2.4.6 Final](https://github.com/Gxbbykko/UndercoverHDContentSupport) ([Nexus Mods download](https://www.nexusmods.com/needforspeedundercover/mods/12)).
- Windows, PowerShell 7, and 64-bit Python 3.8+ for the automatic menu and archive rebuild.
- [Binary v2.8.3](https://github.com/SpeedReflect/Binary/releases) by MaxHwoy (manual User Mode only).
- The full HD package was validated with the supported Large Address Aware title profile (MD5 `7D7B0ECE1FE0F52D4622282C412B6761`). HD Content Support v1.2.4.6 expands the native NFS_PP pool from 569 MiB to 768 MiB in-process on that exact profile before initialization; it does not modify the executable on disk. Follow the [framework compatibility notes](https://github.com/Gxbbykko/UndercoverHDContentSupport/blob/main/docs/Compatibility.md). Other executable profiles or modifications are not automatically compatible with this specific installer.

## Animated texture comparisons

These galleries alternate between the exact original DDS payloads and the final HD payloads, using the same display dimensions, layout and background. Each state holds for two seconds. Full packs are shown across multiple pages where needed; click an animation to open it at its native preview size.

### All controller and keyboard prompts

[![Native, Xbox and PlayStation prompt comparison (55 textures)](docs/comparisons/prompts.gif)](docs/comparisons/prompts.gif)

### Font clarity

[![Font atlas comparison (13 distinct atlas pairs)](docs/comparisons/fonts.gif)](docs/comparisons/fonts.gif)

The full atlases and matching detail crops cover 19 changed font records, with identical duplicate pairs shown once. Font RGB and alpha use PBRify V4 and HDcube4Plus-B, respectively; the other categories use HDcube4Plus-B for both channels.

### Loading screen (4 textures)

[![Loading textures](docs/comparisons/loading.gif)](docs/comparisons/loading.gif)

### Boot flow (31 textures)

[![Boot flow textures](docs/comparisons/bootflow.gif)](docs/comparisons/bootflow.gif)

### Manufacturer logos (35 textures)

[![Manufacturer logos](docs/comparisons/logos.gif)](docs/comparisons/logos.gif)

### Gameplay HUD (92 textures)

[![Gameplay HUD textures](docs/comparisons/hud.gif)](docs/comparisons/hud.gif)

### District world map (9 textures)

[![District world map texture comparison](docs/comparisons/district.gif)](docs/comparisons/district.gif)

> These are animated previews of the actual texture payloads, not additional game mods or gameplay captures. GIF color palettes can slightly reduce color precision. The [comparison report](docs/comparisons/ComparisonReport.json) records the verified preview sizes, frame counts and hashes.

## In-game comparison screenshots (earlier build)

<details>
<summary>Show earlier in-game screenshots</summary>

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
These screenshots document the earlier development build. The animated texture previews above use the final frozen build.

</details>

## Installation and uninstallation

See [Installation.md](Installation.md) for the automated PowerShell workflow, optional game-directory backup, manual Binarius workflow, and restoration precautions. The repository source ZIP is not the complete texture package; use the [published release asset](https://github.com/Gxbbykko/Undercover-HD-User-Interface-Package/releases/tag/v1.2.8) instead.

## Project relationship

The texture package is optional artwork. The separate [HD Content Support framework](https://github.com/Gxbbykko/UndercoverHDContentSupport) can operate with original textures and does not depend on these archives. Independent texture authors are responsible for adapting and testing their own packages.

## Credits and license

- Electronic Arts / EA Black Box — original game and interface artwork.
- AeroWidescreen — HD Content Support methodology that informed the separate framework.
- ThirteenAG and FusionFix contributors — game fixes and compatibility.
- MaxHwoy — Binary.
- Kim2091 — PBRify project.
- HDcube model authors — HDcube4Plus-B upscaling.
- Gxbbykko — project development, HD interface processing, native archive integration and testing.

Project-owned code, installer scripts and documentation are licensed under [GNU GPL v3](LICENSE), version 3 only. Original game assets, trademarks and third-party material remain subject to their respective owners' rights and licenses; this repository does not grant rights to redistribute those materials. See [NOTICE.md](NOTICE.md).

This is an unofficial fan modification, not affiliated with Electronic Arts.
