---
title: What's new
description: "One short entry per release of yakbd, the YAKBD Editor and the format specification, newest first."
---

# What's new

One short entry per release, newest first. Downloads are always on the latest release pages:
[yakbd](https://github.com/yakbd/yakbd-cli/releases/latest) (the tool) and
[YAKBD Editor](https://github.com/yakbd/yakbd-gui/releases/latest). [Install](/guide/) says how to install them.
The format's own changelog is [Status and changelog](/spec/status). The entries before 0.12 describe versions that
are withdrawn: their files, tools and promises do not carry over to 0.12.

## Specification v0.12.1, YAKBD Editor 0.12.2 (2026-12-14): plainer help texts

The specification `v0.12.1` re-issues format 0.12 with the schema descriptions and reference pages worded more
plainly. Validation is unchanged, and `v0.12.0` is withdrawn. [Status and changelog](/spec/status)

The editor's field help texts and tooltips use the new wording. The editor bundles yakbd 0.12.2.

## yakbd 0.12.2 (2026-12-13): the editor box can be ticked again

In `yakbd-cli-setup.exe` on a computer with YAKBD Editor, the editor's box, once unticked, can be ticked again: ticked
keeps the editor, unticked removes it. [Installer command line](/cli/installer-cli#125-the-wizard)

## yakbd 0.12.1, YAKBD Editor 0.12.1 (2026-12-13): the setup wizard says what it will do

The setup wizard's ready page, its main button and its last page say **Upgrade**, **Repair**, **Change** or
**Remove**, from what the ticked boxes will do. When nothing would change, the button is disabled. The editor
bundles yakbd 0.12.1. [Installer command line](/cli/installer-cli#125-the-wizard)

## Format 0.12, yakbd 0.12.0, YAKBD Editor 0.12.0 (2026-12-13): a file builds only the targets it adds

A reset of the format, the tool and the editor. Format 0.12 replaces 0.4 to 0.8, which are withdrawn with their
schemas, tags and releases, and so are the releases of yakbd and the editor before 0.12.0. yakbd and the editor
read 0.12 files only. A file of an earlier version is refused and is brought to 0.12 by hand
([Compatibility](/spec/compatibility)). The editor bundles yakbd 0.12.0.

- **Targets are added to a file.** A `.kbl.json` file defines the layout. A target is built or written only when the
  file adds its member under `targets` (`{}` adds one with its default rules). Each target is a translation that
  loses what it cannot express and has settings of its own. A build, check, pin or conversion for a target the file
  does not add is refused with `target.notAdded`, which names the member to add. No target is a default: a command
  without `-target` uses the file's only added build target. [Quick start](/guide/quick-start)
- **One member per target.** `targets.via`, `targets.vial` and `targets.kbdgen` are new; the host table is the
  top-level `hostLayout`; the Windows key names are in `targets.windows.keys.<p>.name`, the `.dof` year and link in
  `targets.dof`.
- **Imports add their own target only.** A `.klc` file adds `targets.windows` and `targets.klc`, a DLL
  `targets.windows`, a `.keylayout` file `targets.macos`, a Keyman source `targets.keyman`, and so on.
- **Editor.** **File › New** holds the layout only, with no target; **File › Open** opens `.kbl.json` files only and
  **File › Import** reads every other format. **Layout › Add Build Target…** adds a target and opens its page; **Remove
  Target…** takes it out. Build, Pin and Export list the added targets only. [YAKBD Editor](/editor/)

## Format 0.8, yakbd 0.11.0, YAKBD Editor 0.11.0 (2026-12-13): QMK, VIA, Vial, Kanata, .dof and akl.gg

The editor bundles yakbd 0.11.0. A 0.4 to 0.7 file stays valid as it is; only a file that uses a new member or names a
new kind needs 0.8.

- **QMK, VIA and Vial.** `compile -target qmk` writes a QMK `keymap.json`; `convert` writes VIA `.layout.json`
  and Vial `.vil` saved layouts and reads a `keymap.json` back. Each character is sent as the key press that types
  it under the computer's layout, from the host table `targets.hostLayout`; `-host` fills that table from a
  `.klc`, DLL, `.keylayout` or XKB file, `-board` the board's keys from its QMK `info.json`, and `pin` writes
  both into the file. A `keymap.json` import takes the keymap's own layout macro from the board. Checked by firmware
  build and host tests only. [QMK](/guide/qmk), [VIA and Vial](/guide/via), [QMK, VIA and Vial builds](/spec/qmk)
- **Kanata.** `compile -target kanata` writes a Kanata `.kbd` through the same host table. [Kanata](/guide/kanata)
- **`.dof` and akl.gg.** `convert` reads and writes `.dof` files and akl.gg layout `.jsonc` files: fingers
  (`positions.<p>.finger`), custom layers, magic and repeat keys as markers and transforms, `metadata.year` and
  `metadata.url`; a thumb that types a space is `Space`. [.dof and akl.gg files](/cli/dof-akl)
- **Format 0.8** adds `targets.hostLayout`, `targets.qmk`, `targets.kanata`, `targets.dof`, `targets.akl`,
  `positions.<p>.finger`, `metadata.year`, `metadata.url`, 50 loss kinds and 18 default rules.
  [Compatibility](/spec/compatibility)
- **Editor.** Format 0.8. The page **QMK, Kanata** fills the board from a QMK `info.json` and the host table from a
  layout file; **File › Export** writes VIA, Vial, `.dof` and akl.gg files; **File › Open** converts `keymap.json`,
  `.dof` and akl.gg `.jsonc` files; the key panel shows a position's finger. After opening a Windows layout DLL
  that the computer lists under several languages, the Problems note offers **Fix: Pick the Language from the
  Layout** (`yakbd convert -langid auto`). The last layer tab no longer leaves a gap before the scroll arrows.
  [Targets in the editor](/editor/targets#qmk-kanata-and-the-host-layout)

## Format 0.7.1, yakbd 0.10.1, YAKBD Editor 0.10.1 (2026-12-09): the Windows language is a warning

The editor bundles yakbd 0.10.1. The 0.7 schema is unchanged, and files stay as they are.

- **`windows.langIdMissing` is a warning by default.** `validate -target windows` and the editor's checks pass a
  file without `targets.windows.registration.langId` with that warning: a bare DLL needs `langId`, and an installer
  takes the language when it is installed. `compile -target windows` still fails without `langId` and names it.
  `"windows.langIdMissing": "error"` in `targets.windows.onLoss.kinds` makes `validate` fail as `compile` does.
  [Windows](/guide/windows)

## Format 0.7, yakbd 0.10.0, YAKBD Editor 0.10.0 (2026-12-09): every refusal has a way through the file

The editor bundles yakbd 0.10.0. A 0.4, 0.5 or 0.6 file stays valid as it is; only an `onLoss` that names a new
kind, or a value past a new maximum, needs 0.7.

- **Every refusal has a way through the file.** An error of a non-fatal kind now builds once the file's `onLoss`
  (or `targets.<target>.onLoss`) sets that kind to `"warning"` or `"accept"`; the message ends with
  "in the file: …" and the report entry carries it in `detail.inFile`. `-accept` works as before, on top of the
  file. Accepted, a build writes a stated output: standard keys only on macOS, a name-only XKB section, an Android
  overlay `.kcm` with no keys, a ChromeOS extension without key handlers, Keyman route kmn, a touch layout derived
  from the hardware layers; a Windows dead character that cannot be one unit types its spacing text, columns past
  the fifteenth are left out, a duplicate key code leaves the position out. A failure always has an error entry in
  the report. [Loss kinds](/spec/format#173-loss-kinds), [The report file](/cli/report-file)
- **Imports always write the file**, with every loss in the report as a warning: `.klc` lines MSKLC only warns about,
  DLL modifiers that are dropped, a second CLDR hardware layer set, CLDR ids over 64 characters, kbdgen entries
  outside yakbd's YAML subset. [Moving from MSKLC](/guide/migrating-from-msklc), [CLDR keyboards](/cli/cldr)
- **Format 0.7** adds the loss kinds `windows.keyNameShared`, `windows.stringKeyDuplicate`, `androidime.nameInvalid`,
  `cldr.controlKeyLeftOut`, `cldr.layerSetDropped`, `cldr.idShortened`, `cldr.valueDropped`, `kbdgen.entrySkipped`,
  the default rule `keymanDefault.touchFromHardware` and maxima for six integers. Self-contradictions in a file
  (a long-press default not in its list, a multi-tap of the key itself, a binding on a modifier key, a touch layer
  set without its base layer, row heights that do not match the rows) are fatal, and the message names the fix.
  [Compatibility](/spec/compatibility)
- **yakbd 0.10.0** reads, writes and validates 0.7 beside 0.6, 0.5 and 0.4. `validate -target windows` checked as
  `compile` does: without `targets.windows.registration.langId` it reported the error `windows.langIdMissing`
  (a warning from 0.10.1). [Windows](/guide/windows)
- **YAKBD Editor 0.10.0** bundles yakbd 0.10.0 and opens, edits and saves 0.7 files. A failed build names the tool's
  reason in the status bar.

## Format 0.6, yakbd 0.9.0, YAKBD Editor 0.9.2 (2026-12-09): .klc from a DLL import, -langid auto

The editor bundles yakbd 0.9.0. A 0.4 or 0.5 file stays valid as it is; only an `onLoss` that names the new kind
needs 0.6.

- **Format 0.6** adds one loss kind, `klc.importPinsDropped` (warning): a `.klc` export of a layout imported from a
  DLL is written instead of refused. A `.klc` file holds neither `useTableA: false` nor the pinned order of the
  tables, so MSKLC adds its default keys and orders the tables itself. The keys of the source type as before.
  [Loss kinds](/spec/format#173-loss-kinds), [Compatibility](/spec/compatibility)
- **yakbd 0.9.0** reads, writes and validates 0.6 beside 0.5 and 0.4, and reports `klc.importPinsDropped` for files
  of every version. `convert` takes `-accept KINDS`. `convert -langid auto`: for a DLL that Windows registers
  under several languages (`kbdus.dll` under seven), the lowest registration with a plain layout name (`0409` "US").
  Without it, the warning lists them, and the report file holds them in `detail.registry.candidates`.
  `installer.dllNameTaken` suggests a name from the layout's `-t-k0-` name or from the imported DLL's name
  (`kbdus1`) instead of the old language id. [Recovering a layout](/guide/recover-a-layout),
  [Commands](/cli/#convert)
- **Docs**: the recipes summarise the Windows build rules (a shorter reading list); tests state `locks` per
  keystroke; what leaving out the Ctrl+Alt twins means; `langId` comes from the language the person names; how to
  run `yakbd.exe` on Windows when it is not on the PATH. [Recipes](/spec/recipes),
  [Running yakbd on Windows](/guide/windows#running-yakbd-on-windows)
- **YAKBD Editor 0.9.2** bundles yakbd 0.9.0 and opens, edits and saves 0.6 files.

## yakbd 0.8.1, YAKBD Editor 0.9.1, format 0.5.1 (2026-12-08): upgrading a layout in use without a restart

The editor bundles yakbd 0.8.1. The format is unchanged (0.5.1 is text only; the schema is byte for byte 0.5.0's).

- **yakbd 0.8.1**: a layout installer that upgrades a layout in use no longer needs a restart: it renames the loaded
  DLL aside, puts the new one in its place and restarts the text input process, so the new name shows at once.
  Changed keys type after you sign out and in. A restart (exit code 3010) is asked for only when the DLL cannot be
  renamed, and the note then says to choose Restart, not Shut down. `validate -target windows` and `installer` warn
  `installer.layoutTextNotShown` when `registration.layoutText` differs from the name Windows shows.
  [Windows installers](/cli/installer), [The layout's name](/guide/windows#the-layouts-name)
- **Format 0.5.1**: the Windows texts say which name Windows shows (the DLL's, `strings.layoutName`; `layoutText`
  only as a fallback), what the taskbar indicator shows, and what an upgrade over a layout in use does.
  [Windows builds](/spec/windows#23-the-name-and-the-indicator-text-informative)
- **YAKBD Editor 0.9.1** bundles yakbd 0.8.1; nothing else changed.

## Format 0.5, yakbd 0.8.0, YAKBD Editor 0.9.0 (2026-12-08): a taskbar icon for Windows layouts

The editor bundles yakbd 0.8.0. A 0.4 file stays valid as it is; only a file with the new member needs 0.5.

- **Format 0.5** adds one member, `targets.windows.indicatorIcon`: a Windows layout's own icon in the taskbar's
  input indicator and the Windows key + Space list, instead of the language abbreviation. It holds a `.ico`
  (base64). Placement `dll` (the default) builds it into the layout DLL, and `file` installs it as its own `.ico`.
  Microsoft does not document the registration, so the icon is best effort and shows after signing out and in. A
  0.4 file becomes a 0.5 file by changing `kbl` and `$schema`. [Windows builds](/spec/windows),
  [Windows installation](/spec/windows-install)
- **yakbd 0.8.0** reads, writes and validates 0.5 beside 0.4. `yakbd icon <image.png|image.ico>` turns a PNG into an
  `.ico` with the sizes Windows uses (16 to 80 px) or checks an `.ico`; `-into <file.kbl.json>` puts it into a
  layout (and raises a 0.4 file to 0.5). The installer registers the icon for the installing user, and with the
  sign-in option for new users too. Its end message says the icon shows after signing out and in.
  [Commands](/cli/#icon), [Windows installers](/cli/installer)
- **YAKBD Editor 0.9.0**: the Windows Target page has a **Taskbar icon** section: choose or drop a `.png` or `.ico`,
  see warnings and a preview at 100–200 % on a light and a dark taskbar, choose the placement, **Save icon as…** or
  **Remove**. The editor opens and saves 0.4 and 0.5 files. [Targets in the editor](/editor/targets#taskbar-icon-windows)

## YAKBD Editor 0.8.0 (2026-12-08): the mouse wheel leaves values alone, a better JSON page

The editor still bundles yakbd 0.7.2, and the format is unchanged.

- **The mouse wheel never changes a value.** Turning the wheel over a dropdown, number box, slider or tab row no
  longer changes it: the page under the pointer scrolls instead. An open dropdown list still scrolls.
  [YAKBD Editor](/editor/)
- **The JSON page** takes addresses with or without the leading `/` and dotted ones (`hardware.layers.0`), and shows
  the dotted form. Indentation follows the nesting as you type and is no longer text: it cannot be selected or typed
  into, Home goes to the first character, Copy gives indented JSON and Paste drops pasted indentation. Enter at the
  end of a member adds the missing comma. Changes not yet applied are marked: added lines green (`+`), changed
  values yellow (`~`) with the old value struck through, removed lines red and struck through (`−`), until Apply or
  Revert. [The JSON page](/editor/json-page)

## Format 0.4.10 and 0.4.9 (2026-12-03): Windows DLL names, AltGr on the number pad

Text only; the schema, yakbd 0.7.2 and the editor are unchanged. 0.4.10 corrects one claim of 0.4.9: what
Shift+AltGr types on `NumpadMultiply` is not measured yet.

- **Layout DLL names Windows ships** are listed on [Known values](/spec/reference/known-values#layout-dll-names-windows-ships),
  for choosing a new `targets.windows.dllName` (yakbd reports a taken name as `installer.dllNameTaken`).
- **AltGr on the number pad**: what AltGr and Shift+AltGr type on the operator keys and the Num Lock keys, and what
  the `multiVk` flag does. [Windows builds](/spec/windows)
- **AltGr twins**: the recipes and the `hardware` example say when an AltGr layer also lists `["ctrl", "alt"]`.
  The reference pages show each example of a field once. [Editing recipes](/spec/recipes)

## yakbd 0.7.2, YAKBD Editor 0.7.2, format 0.4.8 (2026-12-03): clearer langId warning, output folders, ISO CLDR export

The schema is unchanged (0.4.8 is text only), and the editor bundles yakbd 0.7.2.

- **Leaving the language out reads as a choice.** `installer.supplies` now says plainly that a Windows layout without
  `registration.langId` is fine (the installer uses the keyboard language active when it runs) and offers a LANGID
  only to fix the layout to one language or for a bare DLL. [Windows installer](/cli/installer)
- **`-o` can name a folder.** An existing folder gets the default file name (the installer writes
  `<dllName>-setup.exe` into it); an output that is a folder otherwise fails with one line before the report.
  [Commands](/cli/)
- **CLDR export of ISO layouts.** A CLDR XML export without `hardware.formId` names the form the bound keys need
  (`iso` when `IntlBackslash` is bound), as the Keyman LDML build does, so an ISO layout needs no form for it.
  [CLDR keyboards](/cli/cldr)
- **Format text 0.4.8**: when `windows.altGrConflict` fires, exactly, and Ctrl+Alt twins in the AltGr layer are the
  intended pattern; a form is optional and changes no Windows, macOS or Linux build; the recipes find keys by what
  the base layer types; notes on yakbd before 0.7 sit in one Compatibility section. [Editing recipes](/spec/recipes)
- **Plain files**: `/llms.txt` lists each page once and is about a fifth shorter. [The documentation as plain files](/spec/ai-tools)

## yakbd 0.7.1, YAKBD Editor 0.7.1, format 0.4.7 (2026-12-03): a free DLL name before the installer

The schema is unchanged (0.4.7 adds the rule below to the Windows mapping), and the editor bundles yakbd 0.7.1.

- yakbd catches a DLL name Windows already uses (e.g. `kbdda` after importing a Windows layout) before you build the
  installer, and suggests a free one: `validate -target windows` and `installer` report `installer.dllNameTaken` as
  an error, `compile` as a warning, and a `dllName` equal to the imported DLL or `.klc` file's name warns. In the
  editor, **Fix: Set dllName** applies the suggested name.
  [Windows installer](/cli/installer), [The report file](/cli/report-file)

## yakbd 0.7.0, YAKBD Editor 0.7.0, format 0.4.6 (2026-12-03): imported layouts that take new layers

The schema is unchanged (0.4.6 changes how pinned Windows choices take new layers), and the editor bundles yakbd 0.7.0.

- **Imports pin only what they need.** `yakbd convert` of a DLL or `.klc` keeps only the Windows pins its default
  rules would not reproduce, and the pins that stay grow with your layers: a new Shift+AltGr or Caps Lock AltGr layer
  gets its own column, a wider row its own table. Adding AltGr letters to a Windows layout needs no pin edits, and a
  file that built before builds the same DLL. [Reading layout DLLs](/cli/dll-import), [Windows builds](/spec/windows)
- **Quieter diagnostics.** Import and validate warnings ask only for what you must supply (the language id and
  `metadata.id`), and the note `dll.registration` says where the language came from. A number-pad Shift output equal
  to the one without Shift is no longer `windows.numpadShiftUnreachable`. A stray or missing command-line argument
  gives one error line, then the usage. [The report file](/cli/report-file), [Commands](/cli/)
- **Editor**: after opening a `.dll`, `.klc` or CLDR file, the conversion's warnings and losses stay in Problems,
  Losses and All (`import` in the new From column) until you save. Problems lists errors and warnings, wraps long
  messages and keeps the height you drag it to. **Show all keys** sits beside the layer tabs, and positions known only
  by scan code that type nothing appear only with it. Number-pad keys read "Num 7". [YAKBD Editor](/editor/)
- **Plain files**: `/llms.txt` says which Start-here pages a small edit can skip, and the recipes summarise
  layer matching and the Caps Lock fallback. [Editing recipes](/spec/recipes)

## yakbd 0.6.2, YAKBD Editor 0.6.2 (2026-12-01): one-click repair of old key names

- Files imported by yakbd 0.6.0 or earlier (names on `NumLock` and `scE045`) are repaired by the **Fix** button in
  the editor's Problems panel: the names move to `NumLock` and `Pause` and `scE045` goes, as one undo step.
  [YAKBD Editor](/editor/), [The report file](/cli/report-file)

## yakbd 0.6.1, YAKBD Editor 0.6.1, format 0.4.5 (2026-12-01): Num Lock and Pause names, a tidier keyboard picture

A fix of the Windows key names; the format is unchanged (0.4.5 corrects how key names map to the Windows tables).
The editor bundles yakbd 0.6.1.

- **Num Lock and Pause get their own names.** Windows names the Num Lock key from its extended key-name table and
  the Pause key from the plain one, both at scan code 45. Importing a layout DLL or `.klc` gave `NumLock` the name
  "Pause" and added a position `scE045` named "Num Lock"; now `NumLock` gets "Num Lock", `Pause` gets "Pause", and
  no `scE045` appears. Built DLLs keep both names where Windows looks for them.
  [Reading layout DLLs](/cli/dll-import), [Coverage: Windows](/spec/coverage/windows)
- **Files imported before.** A file that names both `NumLock` and `scE045` no longer builds for Windows: the error
  `kbl.keyNameShared` says to put Num Lock's name on `NumLock`, Pause's name on `Pause` and remove `scE045` (or
  import the DLL again). [The report file](/cli/report-file)
- **Keyboard page**: with Show all keys, the volume keys sit above Print Screen–Pause and the number pad's extra
  keys on a line above the pad; the remaining keys follow below the keyboard in groups (media, browser, launch,
  system, international, scan codes). [YAKBD Editor](/editor/)

## yakbd 0.6.0, YAKBD Editor 0.6.0, format 0.4.4 (2026-12-01): updates in one click, a full-size keyboard, a character picker

The format is unchanged (0.4.4 adds a tool warning only), and the editor bundles yakbd 0.6.0.

- **Download and install.** The editor's update bar downloads the new version into your Downloads folder, checked
  against the release's `release.json`, and offers **Install now** (Windows, macOS) or **Start the new version**
  (Linux AppImage). The Windows setup asks you to close YAKBD Editor (Retry, Cancel) instead of needing a restart
  afterwards. [YAKBD Editor](/editor/#update-checks), [Update checks](/guide/updates)
- **yakbd** `version -check -download DIR` downloads the newer release's file for this computer. The YAKBD installers
  ask to close programs that use their files (a silent run with the editor open ends with 1603, nothing changed) and
  never replace a file at the next restart. [Commands](/cli/), [Installer command line](/cli/installer-cli)
- **A warning for what the installer supplies.** Building a Windows installer, or `validate -target windows`, of a
  file without `registration.langId` warns (`installer.supplies`) that the installer will choose the language on the
  PC. A bare DLL still needs it. The editor shows it in Problems and does not block Build Installer.
- **`keyboardType` stays valid.** Picking a Windows keyboard type in the editor now also writes `subType` 0, and
  clearing it removes the object. A file that has only a type (or an empty `keyboardType`) gets a **Fix** button in
  Problems: "Add subType 0" or "Remove the empty keyboardType".
- **Save dialogs start in Downloads.** The editor's dialogs for built files start in the folder last used for them,
  the first time in Downloads, never in the editor's own folder.
- **Keyboard page**: a full-size keyboard (function row, navigation keys, arrows, number pad; ISO or ANSI Enter),
  **Show all keys** for the keys a layout does not use yet (F13–F24 and others), evenly spaced layer tabs and a legend
  for the modifier keys.
- **Character picker** for Text and Code points: search by Unicode name, code point or a pasted character, in a small
  window of its own. [YAKBD Editor](/editor/)

## yakbd 0.5.2, YAKBD Editor 0.5.2, format 0.4.3 (2026-12-01): removing a Windows layout no longer blocks the editor's admin setting

A fix of the Windows layout installers; the format is unchanged (0.4.3 adds an installer rule and Windows test
results only), and the editor bundles yakbd 0.5.2.

- **The record of removed layouts has its own registry key.** Since 0.5.1 an uninstall remembers the layouts it
  removed until Windows restarts. It kept that record below `HKLM\SOFTWARE\YAKBD`, and on a PC without that key
  Windows created it as temporary too, so an administrator could not create the editor's system-wide setting
  `HKLM\Software\YAKBD\YAKBD Editor` ([Update checks](/guide/updates)) until the next restart. The record now lives in
  `HKLM\SOFTWARE\YAKBD-Removed`, which holds nothing else and is gone after a restart. Layout installers written by
  yakbd 0.5.1 still use the old place when they uninstall, and do not see the new one when they install. Write them
  again with 0.5.2. A 0.5.2 installer also reads the old place, so removing a 0.5.1 layout and installing a 0.5.2 one
  before a restart still gets a new registration.
  [Windows installers](/cli/installer)

## yakbd 0.5.1, YAKBD Editor 0.5.1, format 0.4.2 (2026-11-30): reinstalling a Windows layout

A fix of the Windows layout installers; the format is unchanged (0.4.2 adds installer rules only), and the editor
bundles yakbd 0.5.1.

- **Installing a layout again after removing it** no longer reuses the removed layout's registration until Windows
  restarts. Windows keeps a removed layout's key tables while you are signed in, and a new or edited layout that got
  the same registration typed with the old tables.
- **Restart Windows if a new layout is not offered.** On Windows 11, a second layout installed while you are signed
  in (another one, or a new version after removing the first) is shown with the language's name only and skipped by
  Windows key + Space until Windows restarts, and the installer cannot detect this. Its end message now says to restart in
  that case, and the uninstaller says to restart before installing again.
  [Windows installers](/cli/installer)

## yakbd 0.5.0, YAKBD Editor 0.5.0, format 0.4.1 (2026-11-30): known values, langId optional, tests that run

The format stays 0.4 (`"kbl": "0.4"`, the same schema file): 0.4.1 adds data and documentation, and every 0.4 file
keeps its meaning.

- **Known values.** Lists of the values some fields take, with their names: Windows language ids (`0438` is
  Faroese), virtual keys and keyboard types. The editor offers them in a list you can type into and shows the name
  of the value you typed, and yakbd names them in its messages. [Known values](/spec/reference/known-values)
- **langId is optional for installers.** A file without `targets.windows.registration.langId` builds a Windows
  installer, which installs the layout for the keyboard language that is active when it runs and says so before it
  changes anything. Only a bare DLL (`yakbd compile -target windows`) still needs it.
  [Choosing the language id](/guide/windows#choosing-the-language-id-langid)
- **Tests run.** `yakbd validate` runs the `tests` a layout file holds and reports a failing check as an error,
  naming the test and what the layout types instead. [tests](/spec/reference/tests)
- **Recovering a layout from a DLL** on Windows takes its language from the registry when Windows filed the file
  under one language, and the layout's id from that language.
- **Linux ARM64 editor.** `yakbd-gui-aarch64.AppImage` (glibc 2.38 or later). [Install](/guide/)
- **Editor look.** The navigation pane follows a switch between light and dark, the layer tabs are compact and
  the "Layer" label before them is gone.
- **Editing recipes**: the pages to read first and how to edit an existing layout.
  [Editing recipes](/spec/recipes)

## 0.4.0 (2026-11-30): a fresh start, update checks, the format reference

yakbd 0.4.0, YAKBD Editor 0.4.0 and the format specification 0.4.0, released together. From here on each one
gets its own version numbers: a fix of yakbd can be 0.4.1 without a new editor or format.

- **A fresh start.** The 0.1 to 0.3 previews are withdrawn: their releases are removed, and yakbd and the editor
  read only format 0.4. Format 0.4 has the shapes of 0.3, so an older file becomes a 0.4 file by changing `"kbl"`
  to `"0.4"` and `"$schema"` to the 0.4 schema address. A few checks are now stricter.
  [Compatibility](/spec/compatibility)
- **Update checks.** yakbd, the editor and the setup wizards tell you when a newer release exists and link to it.
  They never download anything themselves and send nothing about you. Each can be turned off.
  [Update checks](/guide/updates)
- **The format reference.** Every member of a `.kbl.json` file has its own entry with its type, default, allowed
  values and examples, each checked against the schema. [Reference](/spec/reference/)
- **The documentation as plain files.** [`/llms.txt`](/llms.txt), the whole format documentation as one Markdown
  file or one JSON file, and a Markdown copy of every page. [The documentation as plain files](/spec/ai-tools)
