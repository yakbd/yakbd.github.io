---
title: Quick start
---

# Quick start

One `.kbl.json` file holds the whole layout. `yakbd` reads the layout you already have into that file, checks it,
and builds it for each platform. Every command prints a report: errors, warnings, every loss (something a format or
platform cannot hold) and every choice taken from a default rule. A command with an error writes nothing.

## 1. Get a `.kbl.json` file

Convert the layout you have. yakbd reads MSKLC `.klc` files, CLDR keyboard XML, macOS `.keylayout` files, XKB
symbols files, installed Windows layout DLLs, Android `.kcm` files, Keyman `.kmn` sources and touch layouts, and
kbdgen bundles ([kbdgen bundles](/cli/kbdgen)):

```sh
yakbd convert my-layout.klc my-layout.kbl.json          # or .xml, .keylayout, kbdmine.dll
yakbd convert -from xkb symbols-file my-layout.kbl.json # XKB files have no suffix
yakbd convert my-layout.kmn my-layout.kbl.json          # or .kcm, a .kps package, a .kbdgen bundle
```

Or start from one of the [examples](https://github.com/yakbd/kbl-spec/tree/main/examples), or open a file in the
[editor](/editor/) and change it key by key.

## 2. Build it

Pick the platform with `-target`: `windows` (the default of `compile` and `installer`), `macos`, `xkb` (Linux),
`chromeos`, `android` (physical keyboards), `androidime` (Android on-screen keyboard), `ios` or `keyman`.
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
yakbd compile -target android -key mykey.pem my-layout.kbl.json   # the physical-keyboard APK
yakbd compile -target androidime -runtime runtime.apk -key mykey.pem my-layout.kbl.json   # the on-screen keyboard APK
```

```sh [iOS]
yakbd validate -target ios my-layout.kbl.json
yakbd compile -target ios -runtime <runtime folder> my-layout.kbl.json   # writes an Xcode project folder
```

```sh [Keyman]
yakbd validate -target keyman my-layout.kbl.json
yakbd compile -target keyman -o out my-layout.kbl.json   # the .kmp, when Keyman's compiler kmc is installed
```

:::

Any computer builds for any platform, with two steps that need more: the iOS project is then built on a Mac with
Xcode, and a Keyman package needs Keyman's compiler `kmc`. The Android on-screen keyboard and the iOS keyboard are
built from a prebuilt YAKBD keyboard runtime, named with `-runtime`. Choices the file does not make follow simple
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
- **Android**: `adb install` the APK, or open it on the device. Choose the physical-keyboard layout in the
  physical keyboard's settings, or switch the on-screen keyboard on in the on-screen keyboard settings. More in the
  [Android guide](./android).
- **iOS**: open the project in Xcode on a Mac and run it in the simulator, or on your own iPhone or iPad with your
  Apple account, then add the keyboard in Settings, General, Keyboard. More in the [iOS guide](./ios).
- **Keyman**: open the `.kmp` with Keyman, or `km-package-install` it on Linux. More in the [Keyman guide](./keyman).

YAKBD publishes nothing signed, and it signs nothing for you. Android installs only signed APKs, so an Android build
is signed with your own key (`-key`; without one, a test key made for that build). Installing on an iPhone or iPad
needs your own Apple account: a free Apple ID for your own devices, a paid Apple Developer Program membership for
TestFlight and the App Store.

## Next

- [Commands](/cli/): every command and its options.
- [The .kbl.json format](/spec/): what a file holds, with an example.
