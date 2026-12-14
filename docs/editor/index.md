---
title: YAKBD Editor
description: "The YAKBD Editor: a desktop editor for .kbl.json layout files that shows the layout as a keyboard, adds the targets you build, and runs yakbd inside it to check and build them."
---

# YAKBD Editor

The YAKBD Editor is a desktop editor for `.kbl.json` layout files, for Windows, macOS and Linux. It shows the layout
as a keyboard, layer by layer, and lets you change what each key types, the dead keys and the metadata. You add
targets one by one, each with its own page of settings. The [`yakbd` tool](/guide/), which ships inside the
editor, does the checking, converting and building. The editor never makes a platform decision itself.

[Download the editor](/guide/#download) · [Latest release](https://github.com/yakbd/yakbd-gui/releases/latest)

<figure class="shot">
  <img class="only-light" src="/images/editor-light.png" alt="The YAKBD Editor: a layout on a keyboard picture, the key panel and the problems list">
  <img class="only-dark" src="/images/editor-dark.png" alt="The YAKBD Editor in dark appearance">
</figure>

## What it does

- **New** starts a file that holds the layout only: no target is added, so the left menu shows only the layout's
  own pages.
- **Open** opens `.kbl.json` files only.
- **File › Import** (one entry per format) reads every other format yakbd converts: MSKLC `.klc` files, CLDR keyboard XML, Windows layout DLLs,
  macOS `.keylayout` files, XKB symbols files, Android `.kcm` files, Keyman sources, touch layouts and packages,
  kbdgen bundles, QMK `keymap.json` files (the editor asks for the board's `info.json` and the host layout), `.dof`
  and akl.gg `.jsonc` files. The result is a new, unsaved layout that adds the target of its source format and no
  other, with the report of what the conversion changed. That report's warnings and losses stay in Problems, Losses and All
  (marked `import` in the From column) until you save.
- **Layout › Add Build Target…** (also under the left menu) lists the targets the file does not add yet, each with what it needs from you, and adds the
  one you pick with its default rules. Its page opens, and Problems shows what that target loses. **Layout › Remove Target…**
  takes a target out of the file. A target whose fields you clear stays added. Build, Pin and Export list only the
  added targets.
- **Save** writes your edits and nothing else: an untouched file saves byte for byte, and an edit changes only the
  lines of the edited value, in the file's own formatting.
- **Keyboard**: the layout on a full-size keyboard picture (function row, navigation keys, arrows and number pad;
  the ISO or ANSI Enter key as the layout's form has it), one layer at a time. Dead keys, keys that fall back to the
  layer without Caps Lock, and keys that type nothing are marked, and a legend under the keyboard says what the dark
  modifier keys mean. **Show all keys** (beside the layer tabs) also shows the keys the layout does not use yet (F13–F24 above F1–F12, and
  others), and you can give them output there without editing JSON. The volume keys sit above Print Screen–Pause and the
  number pad's extra keys on a line above the pad; other keys (media, browser, launch, system, international, scan
  codes without a key name) follow below the keyboard in groups. A position known only by its scan code that types
  nothing shows only with Show all keys. Arrow keys move between keys, Enter edits.
- **Key panel**: what the key does in the current layer (text, code points, dead key, nothing), its scan code and
  name, and every layer at a glance. An empty Code points field shows an example (`e.g. U+0060`).
- **Character picker**: the symbols button after the **Text** and **Code points** labels (also a touch key's Output
  and a dead key's Stands for and composition fields) opens a small window of its own. Search by Unicode name words
  (tilde, vulgar fraction one sixth), by code point (U+0060, 0x60, 60) or paste a character; combining marks show on
  a dotted circle. Enter, double-click or Insert adds it to the field that had the focus last, for the key selected
  then (Code points: U+XXXX appended; Text: the character), one undo step each. Recent picks come first. Esc closes
  the window, which keeps its size and place. The names are those of Unicode 18.0.0 (as in yakbd). Controls, private
  use and unassigned code points are found only by typing U+.
- **Touch Layout**: the on-screen keyboards (Android, iOS, Keyman touch): rows, key sizes, long-press popups and
  flicks, with a key panel and **Derive from Hardware**. [The Touch Layout page](./touch)
- **QMK**, **Kanata** and **Host Layout** pages: QMK and Kanata when the file adds them, Host Layout (the table
  `hostLayout`) when the file has it or adds QMK, VIA, Vial or Kanata. **Fill from info.json…** on the QMK page takes the board's keys from a QMK `info.json`, **Fill from a layout file…** the host table from the computer's
  layout file (`.klc`, DLL, `.keylayout`, XKB), each as one undo step. **File › Export** writes VIA, Vial, `.dof` and
  akl.gg files, each one the file adds. The key panel shows a position's finger. [Targets in the editor](./targets#qmk-kanata-and-the-host-layout)
- **Dead keys**: the composition tables, the character each dead key stands for, and what happens without a match.
- **Forms** for the metadata, the behaviour and the settings of each added target, made from the format's JSON
  Schema. A field you leave empty is decided by that target's default rule, and Problems lists each such choice. On Windows the
  layout's name in the input switcher and Settings is `metadata.name` (or a pinned `strings.layoutName`), not
  `registration.layoutText`, which is only a fallback ([The layout's name](/guide/windows#the-layouts-name)).
- **Taskbar icon** (Windows page): choose or drop a `.png` or `.ico`, and the layout gets its own icon in the
  taskbar's input indicator and the Windows key + Space list instead of the language abbreviation. yakbd turns a
  PNG into an `.ico` with every size Windows uses; its warnings (not square, too small, sizes missing) show in the
  section and in Problems. A preview shows the icon at 100–200 % on a light and a dark taskbar. Placement: in the
  layout DLL (default) or as a separate `.ico` that can be replaced without a restart; **Save icon as…** and
  **Remove**. The icon shows for the installing user after signing out and in. Microsoft does not document this, so
  it is best effort ([Windows builds](/spec/windows),
  [Windows installation](/spec/windows-install)).
  [Targets in the editor](./targets#taskbar-icon-windows)
- **JSON**: any part of the file as JSON, for what the forms do not cover. The address may be dotted
  (`hardware.layers.0`) or a JSON Pointer with or without the leading `/`. Indentation follows the nesting and is not
  text (Copy gives indented JSON). Enter at the end of a member adds the missing comma. Changes not yet applied are
  marked: added lines green (`+`), changed values yellow (`~`) with the old value struck through, removed lines red
  and struck through (`−`), until Apply or Revert. [The JSON page](./json-page)
- **Problems**: `yakbd validate` runs for the chosen target shortly after every change. Each problem, loss and
  defaulted choice links to the field it concerns. The Problems tab lists errors and warnings (yakbd's information
  notes are under All). Long messages wrap, and the panel keeps the height you drag it to. **Pin Defaults** writes those choices into the file. When the
  selected problem has a one-step repair, a **Fix** button does it as one undo step (for example "Fix: Add subType 0"
  for a `keyboardType` with only a type, or "Fix: Remove the empty keyboardType"). When yakbd reports a repair of its
  own, Fix applies that (for example "Fix: Set dllName" when `targets.windows.dllName` is a name Windows already uses). After importing a Windows layout
  DLL that the computer lists under several languages, the note offers **Fix: Pick the Language from the Layout**
  (`yakbd convert -langid auto`).
- **Required members are filled in**: setting a value inside an object that does not exist yet (such as picking a
  Windows keyboard type) also writes that object's other required members with their defaults (`subType` 0), so the
  file stays valid. Clearing the last value of an optional object removes the object, except a target's own
  member, which stays added.
- **What an installer supplies is a warning**: a Windows layout without `registration.langId` shows the warning
  `windows.langIdMissing` in Problems. Leaving it out is a supported choice: the installer chooses the language on the
  PC, so Build Installer is not blocked. Setting it ties the layout to one language. A bare DLL (Build) needs it.
- **Build** and **Build Installer** run `yakbd compile` and `yakbd installer` for the chosen added target: the Windows
  installer, the macOS zip, the Linux archive, or the other targets' sources and packages. Each save dialog for
  built files starts in the folder you last used for it, the first time in your Downloads folder (never in the
  editor's own folder).
- Undo and redo for every edit, recent files, light and dark appearance.
- The mouse wheel never changes a value: over a dropdown, number box, slider or tab row it scrolls the page under
  the pointer (an open dropdown list still scrolls).
- **Updates**: the editor tells you when a newer release exists and, when you ask, downloads it into your Downloads
  folder and starts its setup. [Update checks](#update-checks)

## Update checks

Once a day, when it starts, the editor asks the `yakbd` tool beside it whether a newer editor release exists
(`yakbd version -check`, which fetches the small `release.json` of the newest release from GitHub).
Nothing about you or your layouts is sent. The `yakbd` tool also downloads the update
(`yakbd version -check -download`). The editor itself uses no network. When there is a newer release, a bar above the layout says so:

<figure class="shot">
  <img class="only-light" src="/images/editor-update-light.png" alt="The bar above the layout: a newer YAKBD Editor is available, with Download and install and Dismiss">
  <img class="only-dark" src="/images/editor-update-dark.png" alt="The update bar in dark appearance">
</figure>

- **Download and install** downloads the new version into your Downloads folder (the bar shows the progress; Cancel
  stops it). The file is checked against the release's `release.json` before it gets its name, and a file of the same
  name is never overwritten. Then:
  - **Install now** (Windows, macOS) asks you to save unsaved changes, starts the setup (Windows) or opens the disk
    image (macOS: drag the editor to Applications), and closes the editor, so no restart is needed afterwards. If
    YAKBD Editor still runs when the setup is about to change files, the setup asks you to close it (Retry, Cancel).
  - **Start the new version** (Linux AppImage) starts the new AppImage and closes this one; the old file stays. Delete
    it when the new one works. An editor that does not run as an AppImage shows **Download**, which opens the release
    page.
  - **Show in folder** opens your Downloads folder.
  - If the download fails, the bar says why, with **Open release page**.
- **Dismiss** hides the bar, and that version is not announced again.
- **Help › Check for Updates…** checks at once and shows the answer in the same bar: a newer version, "up to date",
  or why the check failed (for example no network).
- **Preferences › Updates › Check for updates automatically** (on by default) turns the daily check off.
  Its default for every user of the computer is a system-wide setting. [Update checks](/guide/updates) has the
  address that is asked, what is sent, and the system-wide setting for each platform.

Development and rehearsal builds do not check by themselves.

## Platforms

| | Windows | macOS | Linux |
|---|---|---|---|
| runs on | Windows, x64 and ARM64 | macOS 14.4 or later, Apple silicon and Intel | x86-64 with glibc 2.35 or later (Ubuntu 22.04+, Debian 12+, Fedora) |
| builds for | the targets the file adds | the targets the file adds | the targets the file adds |
| style | Fluent (WinUI 3) | native macOS controls, the system menu bar | Fusion, with the desktop's theme where it has one |
| light and dark | follows Windows | follows macOS | follows the desktop; View › Appearance forces one |

Pick which of the file's added targets a layout is checked and built for under **Layout › Target**, or in the list
beside Validate (see [Targets in the editor](./targets)). The targets are Windows, macOS, Linux, Android (physical and
on-screen keyboards), iOS, ChromeOS, Keyman, QMK and Kanata. What each target builds comes from the `yakbd` tool.

## More

- [Building the editor](./building) from source.
- [What is verified](./verified): what was checked on which system, and what still needs a person.
- [Not code-signed](./code-signing-policy): why, how to check a download, and what to click on Windows and macOS.
