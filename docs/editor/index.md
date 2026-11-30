---
title: YAKBD Editor
description: "The YAKBD Editor: a desktop editor for .kbl.json layout files that shows the layout as a keyboard; checking and building are done by yakbd inside it."
---

# YAKBD Editor

The YAKBD Editor is a desktop editor for `.kbl.json` layout files, for Windows, macOS and Linux. It shows the layout
as a keyboard, layer by layer, and lets you change what each key types, the dead keys, the metadata and the build
choices of each platform. Checking, converting and building are done by the [`yakbd` tool](/guide/), which ships
inside the editor: the editor never makes a platform decision itself.

[Download the editor](/guide/#the-editor) · [Latest release](https://github.com/yakbd/yakbd-gui/releases/latest)

<figure class="shot">
  <img class="only-light" src="/images/editor-light.png" alt="The YAKBD Editor: a layout on a keyboard picture, the key panel and the problems list">
  <img class="only-dark" src="/images/editor-dark.png" alt="The YAKBD Editor in dark appearance">
</figure>

## What it does

- **Open** `.kbl.json` files. MSKLC `.klc` files, CLDR keyboard XML and Windows layout DLLs open as a new, unsaved
  layout, with the report of what the conversion changed.
- **Save** writes your edits and nothing else: an untouched file saves byte for byte, and an edit changes only the
  lines of the edited value, in the file's own formatting.
- **Keyboard**: the layout on a keyboard picture, one layer at a time. Dead keys, keys that fall back to the layer
  without Caps Lock, and keys that type nothing are marked. Arrow keys move between keys, Enter edits.
- **Key panel**: what the key does in the current layer (text, code points, dead key, nothing), its scan code and
  name, and every layer at a glance.
- **Touch Layout**: the on-screen keyboards (Android, iOS, Keyman touch): rows, key sizes, long-press popups and
  flicks, with a key panel and **Derive from Hardware**. [The Touch Layout page](./touch)
- **Dead keys**: the composition tables, the character each dead key stands for, and what happens without a match.
- **Forms** for the metadata, the behaviour and each platform's build choices (Windows, macOS, Linux and the
  others), made from the format's JSON Schema. An empty field leaves the choice to the default rule.
- **JSON**: any part of the file as JSON, for what the forms do not cover.
- **Problems**: `yakbd validate` runs for the chosen platform shortly after every change; each problem, loss and
  defaulted choice links to the field it concerns. **Pin Defaults** writes those choices into the file.
- **Build** and **Build Installer** run `yakbd compile` and `yakbd installer` for the chosen platform: the Windows
  installer, the macOS zip, the Linux archive, or the other targets' sources and packages.
- Undo and redo for every edit, recent files, light and dark appearance.
- **Updates**: the editor tells you when a newer release exists and opens its download page; it never downloads or
  installs anything itself. [Update checks](#update-checks)

## Update checks

Once a day, when it starts, the editor asks the `yakbd` tool beside it whether a newer editor release exists
(`yakbd version -check`, which fetches the small `release.json` of the newest release from GitHub; nothing about you
or your layouts is sent). When there is one, a bar above the layout says so:

<figure class="shot">
  <img class="only-light" src="/images/editor-update-light.png" alt="The bar above the layout: YAKBD Editor 0.4.1 is available, with Download and Dismiss">
  <img class="only-dark" src="/images/editor-update-dark.png" alt="The update bar in dark appearance">
</figure>

- **Download** opens the release page in your browser; download and install the new version as you did this one.
- **Dismiss** hides the bar; that version is not announced again.
- **Help › Check for Updates…** checks at once and shows the answer in the same bar: a newer version, "up to date",
  or why the check failed (for example no network).
- **Preferences › Updates › Check for updates automatically** (on by default) turns the daily check off.
  Administrators and packagers can set its default for everyone: [Update checks](/guide/updates) has the address
  that is asked, what is sent, and the system-wide setting for each platform.

Development and rehearsal builds do not check by themselves.

## Platforms

| | Windows | macOS | Linux |
|---|---|---|---|
| runs on | Windows, x64 and ARM64 | macOS 14.4 or later, Apple silicon and Intel | x86-64 with glibc 2.35 or later (Ubuntu 22.04+, Debian 12+, Fedora) |
| builds for | all eight targets | all eight targets | all eight targets |
| style | Fluent (WinUI 3) | native macOS controls, the system menu bar | Fusion, with the desktop's theme where it has one |
| light and dark | follows Windows | follows macOS | follows the desktop; View › Appearance forces one |

Pick the platform a layout is checked and built for under **Layout › Target**, or in the list beside Validate:
[Targets in the editor](./targets). Besides Windows, macOS and Linux the editor checks and builds for Android
(physical and on-screen keyboards), iOS, ChromeOS and Keyman; what each target builds comes from the `yakbd` tool.

## More

- [Building the editor](./building) from source.
- [What is verified](./verified): what was checked on which system, and what still needs a person.
- [Not code-signed](./code-signing-policy): why, how to check a download, and what to click on Windows and macOS.
