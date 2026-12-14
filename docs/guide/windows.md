---
title: Windows
description: "Build a native Windows keyboard layout DLL and its installer from a .kbl.json file, on any computer."
---

# Windows

yakbd builds a native Windows keyboard layout from a `.kbl.json` file: a layout DLL for each Windows architecture
(x64, x86, ARM64 and the WOW64 build 64-bit Windows needs for 32-bit programs) and one installer that carries them
all. It also reads MSKLC `.klc` files, CLDR keyboard XML and installed layout DLLs, and writes `.klc` files. It runs
on Windows, macOS and Linux and needs no Microsoft tool.

## Build

A file builds for Windows when it adds the target: `"targets": { "windows": {} }`, or **Layout › Add Build Target…** in the
editor. A file read from a `.klc` file or a DLL adds it already (a `.klc` file also adds `targets.klc`, which writes
a `.klc` file back).

```sh
yakbd validate -target windows my-layout.kbl.json    # the build's report, nothing written
yakbd compile -target windows my-layout.kbl.json     # the DLLs, each architecture in a folder of its own
yakbd installer -target windows my-layout.kbl.json   # one installer, for example kbdmine-setup.exe
yakbd installer my-layout.klc                        # straight from a .klc file
yakbd pin -target windows my-layout.kbl.json pinned.kbl.json   # every Windows default written into the file
```

`-target windows` may be left out when Windows is the only build target the file adds. What `targets.windows` does
not state (the DLL name, Windows key codes, Caps Lock per key and more) follows the default rules in
[Windows builds](/spec/windows), and the report lists each one.

### Running yakbd on Windows

Both setups put `yakbd.exe` in `C:\Program Files\YAKBD\CLI`. `yakbd-cli-setup.exe` also puts that folder on the
PATH; `yakbd-gui-setup.exe` does not, and a CLI setup run afterwards keeps that choice unless it is run with
`ADDTOPATH=1` ([Installer command line](/cli/installer-cli)). A new terminal then finds `yakbd`. Without the PATH
entry, give the full path. In PowerShell a quoted path needs `&` in front:

```powershell
& "C:\Program Files\YAKBD\CLI\yakbd.exe" validate -target windows my-layout.kbl.json
```

In Command Prompt the quoted path alone works: `"C:\Program Files\YAKBD\CLI\yakbd.exe" validate ...`.

## Choosing the language id (langId)

Windows files every keyboard layout under a language, and Settings and the input switcher show it there. The file names
that language in `targets.windows.registration.langId`, a Windows language id (LANGID) of four hex digits, for
example `0438` for Faroese or `0406` for Danish.

- **Pick it** from the [list of known values](/spec/reference/known-values#windowslangid-windows-langids), which
  names every LANGID with its language and region. Search the list for the language (`Faroese`) or its tag
  (`fo-FO`). It is usually the language of `metadata.id`, but only you know who the layout is for: a layout made
  from a Danish one can be meant for Faroese.
- **Or leave it out.** An installer (`yakbd installer`) then installs the layout for the keyboard language you have
  switched to when you start it, and says which one. Run it with `LANGID=0438` to choose another. Only a bare DLL
  (`yakbd compile -target windows`) needs `langId`, and fails with `windows.langIdMissing` without it. Leaving
  it out is a supported choice: `installer` says so in the warning `installer.supplies`, and `validate -target windows`
  in the warning `windows.langIdMissing`. Neither needs a fix. `"windows.langIdMissing": "error"` in
  `targets.windows.onLoss.kinds` makes `validate` fail without `langId`, as `compile` does.
- **A layout read from a DLL** (`yakbd convert kbdus.dll ...` on the PC where it is installed) gets the LANGID Windows
  registers it under. When Windows registers the DLL under several languages (`kbdus.dll` under seven), nothing is
  taken and the warning lists them. In that case, set the one you mean in the file, or convert with `-langid XXXX` or
  `-langid auto`, which takes the lowest one whose name is a plain layout name ("US", `0409`)
  ([Recovering a layout](/guide/recover-a-layout)).
- A language Windows has no LANGID for is `0C00`, together with `registration.localeName`
  ([reference](/spec/reference/targets-windows#targetswindowsregistrationlangid)).

`metadata.id` matters too: Windows takes the layout's language name and locale name from it, and the installer
its product code. Write it as a real language tag such as `fo-t-k0-extended`, not `und`
([reference](/spec/reference/metadata#metadataid)).

## Install

Run the installer on the PC that types with the layout. It installs the right DLL for the PC, registers the layout,
adds it to the input list of the user who runs it, upgrades an older version in place (also while the layout is in
use, without a restart; changed keys type after you sign out and in), and is listed under **Settings › Apps ›
Installed apps**. It takes `msiexec`'s switches and exit codes (`/quiet`, `/norestart`, …), listed in
[Installer command line](/cli/installer-cli). [Windows installers](/cli/installer) says what it changes on the PC.

Switch to the layout with Windows key + Space or the input indicator on the taskbar. If it is not offered there, or is
shown only with the language's name, restart Windows: Windows 11 does that to a second layout installed while you are
signed in. For the same reason, restart Windows after removing a layout before you install it again or another one.

The installers are not code-signed, so SmartScreen or Smart App Control may stop them. See
[Windows security prompts](./windows-security-prompts).

## The layout's name

Windows shows the layout's name in the input switcher (Windows key + Space), the indicator's list and Settings. That
name is the one in the DLL, `targets.windows.strings.layoutName`, which is `metadata.name` unless the file pins
another ([reference](/spec/reference/targets-windows#targetswindowsstringslayoutname)). The registry value
`registration.layoutText` is only a fallback that Windows shows when it cannot find the name in the DLL. Changing it
does not rename the layout. When the two differ, `yakbd validate -target windows` and `yakbd installer` warn
`installer.layoutTextNotShown`. Give both the name you want.

To rename a layout, change `metadata.name` (and a pinned `strings.layoutName`) and install the new version over the
old one. The new name shows at once, also while the layout is in use: the installer puts the new DLL in place and
restarts the text input process. Changed keys type only after you sign out and in again. Only if the installer says
a restart is needed (it could not replace the DLL) does the old name stay until then. In that case, choose **Restart**, not Shut
down.

## The taskbar indicator

For a layout of your own, the input indicator on the taskbar shows the abbreviation of the language it is installed
under, such as `ENG` for English or `FAO` for Faroese. The second line that Windows adds under it for its own layouts
(`US`, `UK`, `INTL`, `DA`) comes from a fixed Windows table of the layouts Windows ships. It cannot be set for another
layout, by its name, its language or anything else in the file.

The one way to change what the indicator shows is an icon of the layout's own, `targets.windows.indicatorIcon`:
a small square that replaces the abbreviation, shown after signing out and in. How to make one and its
limits: [indicator icon](/spec/windows), [installing it](/spec/windows-install),
and in the editor, [Taskbar icon](/editor/targets#taskbar-icon-windows). What was measured:
[Windows builds §2.3](/spec/windows#23-the-name-and-the-indicator-text-informative).

## More

- [Moving from MSKLC](./migrating-from-msklc): from a `.klc` file to an installed layout.
- [Recovering a layout](./recover-a-layout): read the installed DLL back into an editable file when the source is lost.
- [CLDR keyboards](/cli/cldr): importing CLDR Keyboard 3.0 files and building them for Windows.
- [Windows builds](/spec/windows) and [Windows installation](/spec/windows-install): the rules a build and an
  installer follow, in the format's specification.
