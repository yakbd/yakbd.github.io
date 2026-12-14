---
title: Quick start
description: "Get a .kbl.json file, add the targets you want to build, check and build each one, in a few commands."
---

# Quick start

A `.kbl.json` file defines the layout: its keys, layers, dead keys and behaviour. A target is built only when the
file adds it, under `targets`. Each target is a translation of the layout: it loses what the target cannot express,
and it has settings of its own. Where the file leaves a setting out, the target's documented default rules apply.
Every command prints a report: errors, warnings, every loss and every setting taken from a default rule. A command
with an error writes nothing.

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

The new file adds the target of its source format and no other: a `.klc` file gives `targets.windows` and
`targets.klc`, a DLL `targets.windows`, a `.keylayout` file `targets.macos`, a Keyman source `targets.keyman`, a
`.dof` file `targets.dof`.

Or start from one of the [examples](https://github.com/yakbd/kbl-spec/tree/main/examples), or make a new file in
the [editor](/editor/) (**File › New** holds the layout only, with no target) and change it key by key.

## 2. Add a target

A target is added when its member is in `targets`; `{}` adds it with its default rules:

```json
"targets": {
  "windows": {},
  "macos": {}
}
```

In the editor, **Layout › Add Build Target…** does the same. The members are `windows`, `macos`, `xkb` (Linux), `chromeos`,
`android` (physical keyboards), `androidime` (Android on-screen keyboard), `ios`, `keyman`, `qmk` (a programmable
keyboard's `keymap.json`), `kanata`, and the file formats `klc`, `cldr`, `via`, `vial`, `dof`, `akl` and `kbdgen`
([`targets`](/spec/format#16-targets)). A build, a check or a conversion for a target the file does not add is
refused with `target.notAdded`, and the message names the member to add.

Some targets need more than `{}` before they build. QMK, VIA, Vial and Kanata need the computer's layout (the host
table), and QMK also needs the board's keys. An Android or iOS keyboard becomes part of an app of your own. Each
target's page says what it needs.

## 3. Build it

Name the target with `-target`. A file that adds exactly one build target may leave `-target` out; a file that adds
several needs it. `validate` shows the build's report without writing anything; `installer` writes the file you
hand out.

::: code-group

```sh [Windows]
yakbd validate -target windows my-layout.kbl.json
yakbd installer -target windows my-layout.kbl.json   # writes kbdmine-setup.exe (the DLL name + -setup.exe)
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
yakbd convert my-layout.kbl.json my-layout.layout.json      # VIA (targets.via); my-layout.vil for Vial (targets.vial)
```

```sh [Kanata]
yakbd validate -target kanata -host us.klc my-layout.kbl.json
yakbd compile -target kanata -host us.klc my-layout.kbl.json   # <id>.kbd
```

:::

For Windows, a file without `targets.windows.registration.langId` (one not read from a `.klc` file or a DLL) gets
the warning `windows.langIdMissing` from `validate -target windows`. Without it, `installer` builds and installs for the
keyboard language active when it runs, and only `compile` (a bare DLL) needs `langId` ([Windows](/guide/windows)).

Any computer builds an added target. Android and iOS keyboards are not apps: each target writes the keyboard's
sources and resources with a README naming what to paste into your own app (an iOS one is built on a Mac with
Xcode). A Keyman package needs Keyman's compiler `kmc`. The report lists every setting a target took from its
default rules. To change one, write it into the target's member: `yakbd pin` writes the defaults of one added
target into the file, ready to edit (see [Targets](/cli/targets)).

## 4. Install it

- **Windows**: run the `-setup.exe`. It installs the layout for x64, x86 and ARM64 PCs, upgrades in place, and is
  listed under Installed apps. If you are replacing a layout installed by MSKLC, read [Moving from MSKLC](./migrating-from-msklc)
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
