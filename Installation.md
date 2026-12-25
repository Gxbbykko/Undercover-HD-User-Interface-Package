# Installation and uninstallation

These instructions apply to the published [HD User Interface Package v1.2.8](https://github.com/Gxbbykko/Undercover-HD-User-Interface-Package/releases/tag/v1.2.8), not to the repository source ZIP. Download the attached `UndercoverHDUI-BinariusInstaller-Release-Auto.zip` release asset.

## Requirements

- A compatible Need for Speed: Undercover PC installation with the tested pre-HD version of the game's texture archives, including the original versions of the prerequisite controller packs.
- Install the required FusionFix components and [Undercover HD Content Support v1.2.4.6 Final](https://www.nexusmods.com/needforspeedundercover/mods/12). The full package was validated on the exact Large Address Aware title profile (MD5 `7D7B0ECE1FE0F52D4622282C412B6761`). On this profile the final ASI expands the native NFS_PP pool to 768 MiB before initialization, without changing the executable on disk. Follow the [framework compatibility notes](https://github.com/Gxbbykko/UndercoverHDContentSupport/blob/main/docs/Compatibility.md). The texture installer itself does not patch the executable, ASI or configuration.
- Windows, PowerShell 7 and an installed 64-bit Python 3.8 or newer. Binarius/Binary is necessary only if you prefer the manual User Mode workflow.
- Reserve at least 3 GiB of free space on the installer work volume and space for the optional backup and temporary file replacements.

Confirm the original game launches. Close Undercover, Binarius and other modding tools before installation.

## Automatic installation (recommended)

1. Extract the **complete release ZIP** into its own folder, separate from the actual game folder.
2. Read `START-HERE.txt` and double-click `Launch-HDUI-Installer.cmd`.
3. Select menu option **5** and choose the actual Undercover game directory containing `nfs.exe`.
4. The default work directory is separate from the game and mod folder. Use option **6** to choose another new work path if needed. Do not select the extracted mod package or the game directory itself as the work directory.
5. Choose **1 — Install HD UI**, type `INSTALL`, then decide whether to create the optional durable game-folder backup. The recommended/default answer is **Yes**.
6. Wait for `PORTABLE_LIVE_INSTALL_PASS: 33/33 exact hashes` and `AUTO_INSTALL_PASS`. Start the **real** game only after success.

Preparation rebuilds the exact tested native archives from the supplied DDS textures and the user's verified local pre-HD game files. CandidateGame is an isolated verification stage, not a playable game installation.

## Optional permanent backup

The default recommended backup lives inside the actual game directory:

```text
UndercoverHDUI_Backup/
├── BackupPlan.json
├── KEEP-THIS-BACKUP.txt
└── Payload/
    ├── Vanilla/
    └── HD/
```

The backup includes verified pre-HD originals and the exact HD rollback cache (about 675 MiB additional storage). Option **7** creates/verifies the backup without committing a live texture change; first-time preparation may rebuild HD data.

- Keep this directory intact. The optional backup is tied to the same game path, release and supported runtime.
- An existing exact backup is retained and validated rather than overwritten.
- With this backup, users can re-extract the same release and uninstall later even if the extracted mod directory and external installer work directory were deleted.
- If the additional game-directory backup is declined, retain the mandatory external installer work directory containing the verified rollback copies.
- The backup and locally rebuilt archives contain private local game data; they are not distribution payloads.

## Uninstall

1. Close the game.
2. Open the automatic menu, select the same game location and choose **2 — Uninstall**.
3. Confirm `UNINSTALL`. If the external work directory is gone, the installer can reconstruct it from the valid permanent backup; choose a fresh external work path when necessary.
4. Wait for `PORTABLE_LIVE_UNINSTALL_PASS: 33/33 exact hashes` and `AUTO_UNINSTALL_PASS`.

The uninstaller restores the 33 verified pre-HD archive/cache paths to their exact original hashes. It does not remove FusionFix, HD Content Support, game saves, or the user's configuration. Keep the backup for future restoration.

If an interrupted installation left a recognized mixture of HD and original files, close the game and use **4 — Recovery**. Unknown or missing live file hashes are refused rather than overwritten. The work directory and backup must remain separate from the extracted download.

## Manual Binarius User Mode installation

For users who prefer manual installation, follow **Option B** in the release's `START-HERE.txt`.

The root `Manage-UndercoverHDUI.ps1` prepares the isolated work directory and generates `Install-HD.end` and `Restore-Original.end`. Open the appropriate launcher in Binarius User Mode, select the **CandidateGame directory in the prepared work folder**, and close Binarius when it finishes. Then run the corresponding verification and explicit commit commands in `START-HERE.txt`. Do not select the real game directly for the generated Binarius launcher.

## Scope and compatibility

The portable rebuild and automated menu passed the author's install, gameplay, uninstall and recovery tests on the supported configuration. This is not a guarantee of compatibility with arbitrary executable versions or other mods changing the same archives. Exact SHA-256 comparison of source and output files protects the frozen release; do not bypass unknown-file errors.
