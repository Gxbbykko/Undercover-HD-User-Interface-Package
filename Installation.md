# Installation and uninstallation

These instructions apply to the complete HD User Interface Package release, not to the repository source ZIP. Release publication is pending.

## Prerequisites

Install the required FusionFix and Undercover HD Content Support components for the supported game executable. Follow the framework's compatibility and memory requirements. Confirm the game launches before installing the artwork. Close the game before changing files.

## Install

1. Extract the complete release to its own directory. Keep `Install.end`, `Uninstall.end`, `Binary/`, `FRONTEND/`, `GLOBAL/`, `LANGUAGES/`, `TRACKS/` and `scripts/` together.
2. Open Binary v2.8.3 in **User Mode**.
3. Select `Install.end`, then select the correct Undercover game directory containing `nfs.exe`.
4. Enable **Do you want to backup your texture files?** when installing over the original files for the first time. The installer stores preserved files in `HDTextureBackup` under the game directory.
5. Finish installation and inspect Binary's result for errors before starting the game.

## Backup precautions

- The backup records the files present at installation time; it does not identify whether they are original or modified.
- Create the first backup from the intended original configuration, including the controller texture archives installed by the prerequisite mod. Never create a new original backup from an already HD-modified installation.
- Keep an independent copy of the original files. The installer is not a transactional backup tool and does not validate SHA-256 contents.
- An existing complete backup is preserved rather than overwritten. If a backup is incomplete or an installation fails, stop and inspect the files before retrying.
- If backup is disabled and no usable backup exists, the uninstaller cannot restore the original textures.

## Uninstall

1. Close Undercover.
2. Open Binary in User Mode and select `Uninstall.end`.
3. Select the same game directory used for installation.
4. Complete restoration from `HDTextureBackup` and check for errors.

The uninstaller restores the 33 texture archives from the backup. It does not uninstall FusionFix or HD Content Support, modify the executable, or remove save data. Keep the backup for future restoration.

## Scope

The package replaces whole native archives. Other mods changing the same archives can conflict or be replaced. Third-party texture packages require their own adaptation and validation.
