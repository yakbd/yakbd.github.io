---
title: Quick start
description: "Get a .kbl.json file from the layout you have, check it and build it for each platform, in a few commands."
---

# Quick start

One `.kbl.json` file holds the whole layout. `yakbd` reads the layout you already have into that file, checks it,
and builds it for each platform. Every command prints a report: errors, warnings, every loss (something a format or
platform cannot hold) and every choice taken from a default rule. A command with an error writes nothing.

## 1. Get a `.kbl.json` file

Convert the layout you have. yakbd reads MSKLC `.klc` files, CLDR keyboard XML, macOS `.keylayout` files, XKB
symbols files, installed Windows layout DLLs, Android `.kcm` files, Keyman `.kmn` sources and touch layouts,
kbdgen bundles ([kbdgen bundles](/cli/kbdgen)), QMK `keymap.json` files ([QMK](./qmk)), and `.dof` and akl.gg layout
files ([.dof and akl.gg](/cli/dof-akl)):

```sh
yakbd convert my-layout.klc my-layout.kbl.json          # or .xml, .keylayout, kbdmine.dll
yakbd convert -from xkb symbols-file my-layout.kbl.json # XKB files have no suffix
yakbd convert my-layout.kmn my-layout.kbl.json          # or .kcm, a .kps package, a .kbdgen bundle
yakbd convert my-layout.dof my-layout.kbl.json          # or an akl.gg .jsonc
```

Or start from one of the [examples](https://github.com/yakbd/kbl-spec/tree/main/examples), or open a file in the
[editor](/editor/) and change it key by key.

## 2. Build it

Pick the platform with `-target`: `windows` (the default of `compile` and `installer`), `macos`, `xkb` (Linux),
`chromeos`, `android` (physical keyboards), `androidime` (Android on-screen keyboard), `ios`, `keyman`, `qmk`
(a programmable keyboard's `keymap.json`; VIA and Vial saved layouts through `convert`) or `kanata`.
`validate` shows the build's report without writing anything;
`installer` writes the file you hand out.

::: code-group

```sh [Windows]
yakbd validate -target windows my-layout.kbl.json
yakbd installer my-layout.kbl.json               # writes kbdmine-setup.exe (the DLL name + -setup.exe)
```

```sh [macOS]
yakbd validate -target macos my-layout.kbl.json
yakbd installer -target macos my-layout.kbl.json # writes the zip: the layout bundle and a README
```

```sh [Linux]
yakbd validate -target xkb my-layout.kbl.json
yakbd installer -target xkb my-layout.kbl.json   # writes the .tar.gz: the XKB files and install.sh
```

```sh [ChromeOS]
yakbd validate -target chromeos my-layout.kbl.json
yakbd compile -target chromeos -o out my-layout.kbl.json   # writes out/<engineId>/: the extension
```

```sh [Android]
yakbd validate -target android my-layout.kbl.json
yakbd compile -target android my-layout.kbl.json      # <id>-android/: the .kcm and its resources for your app
yakbd compile -target androidime my-layout.kbl.json   # <id>-androidime/: the on-screen keyboard's sources
```

```sh [iOS]
yakbd validate -target ios my-layout.kbl.json
yakbd compile -target ios my-layout.kbl.json   # <slug>-ios/: the keyboard extension's sources
```

```sh [Keyman]
yakbd validate -target keyman my-layout.kbl.json
yakbd compile -target keyman -o out my-layout.kbl.json   # the .kmp, when Keyman's compiler kmc is installed
```

```sh [QMK, VIA, Vial]
yakbd pin -target qmk -board info.json -host us.klc my-layout.kbl.json   # the board and the host table, into the file
yakbd compile -target qmk my-layout.kbl.json                # keymap.json
yakbd convert my-layout.kbl.json my-layout.layout.json      # VIA; my-layout.vil for Vial
```

```sh [Kanata]
yakbd validate -target kanata -host us.klc my-layout.kbl.json
yakbd compile -target kanata -host us.klc my-layout.kbl.json   # <id>.kbd
```

:::

For Windows, without `targets.windows.registration.langId` (a file not read from a `.klc` file or a DLL),
`validate -target windows` reports the warning `windows.langIdMissing`: `installer` builds and installs for the
keyboard language active when it runs, and only `compile` (a bare DLL) needs `langId` ([Windows](/guide/windows)).

Any computer builds for any platform. Android and iOS keyboards are not apps: each target writes the keyboard's
sources and resources with a README naming what to paste into your own app (an iOS one is built on a Mac with
Xcode); a Keyman package needs Keyman's compiler `kmc`. Choices the file does not make follow simple
default rules, and the report
lists each one. When a default is not what you want, write the choice into the file: `yakbd pin` writes every
default into it, ready to edit (see [Targets](/cli/targets)).

## 3. Install it

- **Windows**: run the `-setup.exe`. It installs the layout for x64, x86 and ARM64 PCs, upgrades in place, and is
  listed under Installed apps. Replacing a layout installed by MSKLC? Read [Moving from MSKLC](./migrating-from-msklc)
  first. More in the [Windows guide](./windows).
- **macOS**: copy the bundle from the zip into `~/Library/Keyboard Layouts`, then add the layout in
  **System Settings › Keyboard › Text Input**. More in the [macOS guide](./macos).
- **Linux**: unpack the archive and run `install.sh` as yourself (no root), then pick the layout in your desktop's
  keyboard settings (GNOME, KDE Plasma, sway or X11). More in the [Linux guide](./linux).
- **ChromeOS**: load the folder unpacked in `chrome://extensions` (Developer mode), then add the input method in
  the ChromeOS keyboard settings. More in the [ChromeOS guide](./chromeos).
- **Android**: copy the folder into your app module and paste the manifest entry its README shows, then build and
  install your app. Choose the physical-keyboard layout in the physical keyboard's settings, or switch the
  on-screen keyboard on in the on-screen keyboard settings. More in the
  [Android guide](./android).
- **iOS**: in Xcode on a Mac, add a Custom Keyboard Extension target to your app and drop in the folder's
  `Keyboard/` files; run it in the simulator, or on your own iPhone or iPad with your Apple account, then add the
  keyboard in Settings, General, Keyboard. More in the [iOS guide](./ios).
- **Keyman**: open the `.kmp` with Keyman, or `km-package-install` it on Linux. More in the [Keyman guide](./keyman).
- **QMK, VIA, Vial**: build and flash the firmware with QMK from the `keymap.json`, or load the saved layout in VIA
  or Vial. The keyboard types the layout while the computer's layout is the host layout of the file. More in the
  [QMK guide](./qmk) and [VIA and Vial](./via).
- **Kanata**: run Kanata with the `.kbd` file, with the host layout selected on the computer. More in the
  [Kanata guide](./kanata).

YAKBD publishes nothing signed, and it signs nothing for you: your Android or iOS app, its ids, version and signing
are yours. Installing on an iPhone or iPad needs your own Apple account: a free Apple ID for your own devices, a paid Apple Developer Program membership for
TestFlight and the App Store.

## Next

- [Commands](/cli/): every command and its options.
- [The .kbl.json format](/spec/): what a file holds, with an example.
