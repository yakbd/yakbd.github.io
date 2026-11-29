---
title: What's new
---

# What's new

One short entry per release, newest first. Downloads are always on the latest release pages:
[yakbd](https://github.com/yakbd/yakbd-cli/releases/latest) (the tool) and
[YAKBD Editor](https://github.com/yakbd/yakbd-gui/releases/latest); how to install them is in [Install](/guide/).
The format's own changelog is [Status and changelog](/spec/status).

## Specification (2026-11-29): schema downloads

Each format version's `kbl.schema.json` is now attached to its [release](https://github.com/yakbd/kbl-spec/releases/latest)
([Validating a file](/spec/#validating-a-file)). The page "The touch runtime file" is gone: it described yakbd's
internal build output; what a layout means on Android and iOS is on [Android on-screen keyboard](/spec/androidime).

## Editor 0.3.0-preview.2 (2026-11-29): Appearance on Windows, smoother menus

YAKBD Editor 0.3.0-preview.2, with yakbd 0.3.0-preview.2 inside.

- **View › Appearance** Light and Dark now work on Windows: the window and its menus follow the choice, not only
  the Windows setting.
- **Menus** open with one smooth fade (two open animations no longer fight over the menu's opacity).
- **Setup**: `yakbd-gui-setup.exe` has the new Windows 11 look of the yakbd setup wizards.

## 0.3.0-preview.2 (2026-11-29): GitHub Actions workflow, new setup look

yakbd 0.3.0-preview.2, format 0.3 (preview).

- **GitHub Actions**: the reusable workflow `build-layouts.yml` builds all your layouts for several targets in one
  cheap job on `ubuntu-slim`. [GitHub Actions](/cli/github-actions)
- **Setup wizard**: `yakbd-cli-setup.exe` (and the editor's setup made with it) has a Windows 11 look: Segoe UI
  Variable, a white page and a command band.

## Editor 0.3.0-preview.1 (2026-11-29): Qt Widgets, touch layouts, all eight targets

YAKBD Editor 0.3.0-preview.1, with yakbd 0.3.0-preview.1 inside.

- **Rewritten on Qt Widgets**: the same pages (Keyboard, Touch Layout, Dead Keys, the forms and targets, JSON), the
  Problems panel and keyboard-first navigation, as a native desktop app. [YAKBD Editor](/editor/)
- **Windows 11 look**: WinUI 3 style, the menu in the title bar, Mica, Fluent icons, light and dark following Windows,
  and Windows high contrast. macOS uses the native macOS style, Linux the desktop's.
- **Touch layouts**: the Touch Layout page edits on-screen keyboards: rows, keys, long-press popups and flicks, and
  **Derive from Hardware**. [The Touch Layout page](/editor/touch)
- **The 0.3 targets**: the target picker offers Android (physical and on-screen), iOS, ChromeOS and Keyman beside
  Windows, macOS and Linux. [Targets in the editor](/editor/targets)

## 0.3.0-preview.1 (2026-11-29): ChromeOS, Android, iOS and Keyman

yakbd 0.3.0-preview.1, format 0.3 (preview). The YAKBD Editor stays at 0.2.0-preview.1; it gets the new
platforms with its next release.

- **ChromeOS**: `yakbd compile -target chromeos` builds an input-method extension for physical keyboards, to load
  unpacked or publish yourself. [ChromeOS guide](/guide/chromeos)
- **Android**: `-target android` writes a key character map and its resources for physical keyboards,
  `-target androidime` the sources of an on-screen keyboard; each goes into your own app, with a README naming the
  manifest entry to paste. `.kcm` files convert to and from `.kbl.json`. [Android guide](/guide/android)
- **iOS**: `-target ios` writes the sources of a keyboard extension to add to your own app in Xcode on a Mac;
  a device install needs your own Apple account. [iOS guide](/guide/ios)
- **Keyman**: `-target keyman` builds a `.kmp` package with Keyman's compiler `kmc`; layouts with touch layers
  also get a KeymanWeb keyboard. `.kmn` sources and touch layouts convert to and from `.kbl.json`.
  [Keyman guide](/guide/keyman)
- **kbdgen bundles** (Divvun) convert to and from `.kbl.json`. [kbdgen bundles](/cli/kbdgen)
- **Format 0.3** adds the five targets (Android and iOS without app fields: the app is yours) and touch layers
  (rows, key sizes, long-press, multi-tap, flicks); 0.1 and 0.2 files are unchanged. [The format](/spec/)

## 0.2.0-preview.1 (2026-11-28): macOS and Linux

yakbd and the YAKBD Editor 0.2.0-preview.1, format 0.2 (preview). The editor downloads are now
`yakbd-gui.dmg` and `yakbd-gui-x86_64.AppImage`.

- **macOS**: `yakbd installer -target macos` builds a layout bundle and a zip with install steps, on any computer.
  `.keylayout` files convert to and from `.kbl.json`. [macOS guide](/guide/macos)
- **Linux (XKB)**: `yakbd installer -target xkb` builds an archive with the XKB symbols, Compose and registry files
  and an install script that needs no root, for Wayland and X11. XKB symbols files convert to and from `.kbl.json`.
  [Linux guide](/guide/linux)
- **`-target`** on `compile`, `installer`, `pin` and `validate` picks the platform; Windows stays the default.
  [Targets](/cli/targets)
- **Editor**: pick Windows, macOS or Linux under Layout › Target; Validate, Pin Defaults and Build follow it, with
  forms for the macOS and Linux choices. [Targets in the editor](/editor/targets)
- **Format 0.2** adds `targets.macos` and `targets.xkb` and their loss kinds; 0.1 files are unchanged and stay 0.1.
  [The format](/spec/)

## 0.1.0-preview.3 (2026-11-27)

yakbd and the YAKBD Editor, Windows.

- yakbd converts MSKLC `.klc` files, CLDR keyboard XML and installed layout DLLs to `.kbl.json` and back, and builds
  Windows layout DLLs for x64, x86 and ARM64 with one installer per layout.
- `yakbd-cli-setup.exe` and `yakbd-gui-setup.exe` install the tool and the editor on Windows; the tool also comes
  for macOS and Linux, the editor as a macOS disk image and a Linux AppImage.
- Format 0.1 (preview) with the Windows target.
