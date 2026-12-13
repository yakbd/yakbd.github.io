---
title: The .kbl.json format
description: "Overview of the .kbl.json keyboard-layout format, version 0.8: why it exists, an example, how to validate a file, and the documents."
---

# The .kbl.json format

`.kbl.json` is an open JSON format for keyboard layouts. One file holds everything needed to build one layout: what
each key types with each combination of modifier keys, the dead keys (accent keys that change the next key pressed),
and, per platform, the exact choices a build makes. The `yakbd` tool converts layouts to and from it and builds it
into native layouts.

## Why it exists

Every platform has its own layout format: Windows a DLL, usually made from an MSKLC `.klc` file; macOS a
`.keylayout` file; Linux XKB symbols and Compose files; Android a key character map or an input method; iOS a
keyboard extension; Keyman its own keyboard source. Each can express things the others cannot, and a layout made
for one is hard to move to another.

Unicode CLDR has a good, platform-neutral keyboard format, [CLDR Keyboard 3.0](https://www.unicode.org/reports/tr35/tr35-keyboards.html).
But a CLDR keyboard describes a language's layout, not how to build it for a given system: which key codes, which
file name, how Caps Lock behaves on each key.

A `.kbl.json` file describes one concrete layout. Its main part is platform-neutral and holds everything a CLDR
Keyboard 3.0 file holds: the format is a superset of it. Next to it, one section per platform (`targets.windows`,
`targets.macos`, `targets.xkb`, `targets.android`, `targets.ios` and the others) holds the choices only that platform's build needs. Where a section is silent, a
small set of documented default rules decides, so the file and the specification determine every build.

- **Losses are reported.** When a format or platform cannot hold part of a layout, the tool lists exactly what was
  dropped or changed, by kind of loss. The file says per kind whether that is an error, a warning or fine (`onLoss`).
- **Files are self-contained.** The layout data never refers to another file.
- **Defaults can be written into the file.** `yakbd pin` writes the result of every default rule of a platform into
  the file, which then states every choice itself.

## A small example

An excerpt of [`minimal-qwerty.kbl.json`](https://github.com/yakbd/kbl-spec/blob/main/examples/minimal-qwerty.kbl.json),
shortened (`…` marks what is left out):

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json",
  "kbl": "0.4",
  "metadata": {
    "id": "en-t-k0-kblmin",
    "name": "Minimal QWERTY (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    …
  },
  "positions": {
    "Escape": { "scanCode": "01", "name": "Esc" },
    "Digit1": { "scanCode": "02" },
    …
  },
  "hardware": {
    "layers": [
      { "id": "base",  "modifiers": [[]],        "bindings": { "Digit1": "1", "KeyQ": "q", … } },
      { "id": "shift", "modifiers": [["shift"]], "bindings": { "Digit1": "!", "KeyQ": "Q", … } },
      …
    ]
  },
  "targets": {
    "windows": { "registration": { "langId": "0409" } }
  }
}
```

- `metadata.id` is a BCP 47 language tag, the kind of identifier CLDR uses for its keyboards.
- `positions` names the physical keys (the W3C `KeyboardEvent.code` names) with the scan code each one sends.
- `hardware.layers` lists the layers of a physical keyboard. `modifiers` says which modifier sets select a layer
  (each inner array is one set held together; `[[]]` is no modifier), and `bindings` what each key types there.
- `targets.windows` holds only the Windows language id. Everything else a Windows build needs comes from the
  [Windows default rules](./windows), and the build reports each default it used.

More [example files](./reference/examples) show AltGr and dead keys, a layout imported from CLDR, most Windows
features, the macOS Option layer, Linux Caps Lock handling and touch layouts; each [reference](./reference/) page
has one more, with the lines it is about marked.

## Every member

The [reference](./reference/) has one entry for every member of a file: its type, whether it is required, its
default, the values it allows, what it means, and examples. It is generated from the schema's source, and every
example in it is checked against the schema in the specification's tests. The [specification](./format) remains the
normative text: where the two differ, the specification wins.

## Validating a file

The JSON Schema (draft 2020-12) of each version is published at its own address, which is also its `$id` and the
value of `$schema` in a file of that version:

- `https://yakbd.github.io/kbl-spec/schema/0.8/kbl.schema.json` (0.8)
- `https://yakbd.github.io/kbl-spec/schema/0.7/kbl.schema.json` (0.7)
- `https://yakbd.github.io/kbl-spec/schema/0.6/kbl.schema.json` (0.6)
- `https://yakbd.github.io/kbl-spec/schema/0.5/kbl.schema.json` (0.5)
- `https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json` (0.4)
- `https://yakbd.github.io/kbl-spec/schema/latest/kbl.schema.json` serves the newest version and moves with each
  new minor version, so name the versioned address in a file's `$schema`.

The schema is also attached, with a `SHA256SUMS` file and the [documentation as plain files](./ai-tools), to the
specification's [release](https://github.com/yakbd/kbl-spec/releases/latest). To self-host it, serve the
file unchanged: its `$id` stays the canonical address.

`yakbd validate my-layout.kbl.json` checks the schema and every rule beyond it
([Validation rules beyond the schema](./format#19-validation-rules-beyond-the-schema)). The schema checks the
structure; those rules relate parts of a file to each other (a key that names a dead key needs that dead key in the
same file).

## Versions

The format is **0.8**, which is 0.7 with the targets QMK (`keymap.json`, VIA, Vial) and Kanata through a host table
(`targets.hostLayout`, `targets.qmk`, `targets.kanata`), the formats `.dof` and akl.gg (`targets.dof`,
`targets.akl`), a finger per position, `metadata.year` and `metadata.url` ([QMK, VIA and Vial builds](./qmk),
[Kanata builds](./kanata), [Compatibility](./compatibility)). 0.7 is 0.6 with eight more loss kinds, one more default
rule and maxima for six integers: every refusal has a way through the file ([loss kinds](./format#173-loss-kinds)).
0.6 is 0.5 with one more loss kind, `klc.importPinsDropped` (a `.klc` export of a layout imported from a DLL is
written with a warning). 0.5 is 0.4 with one more member: `targets.windows.indicatorIcon`, a Windows layout's own
icon in the taskbar's input indicator ([Windows builds](./windows#22-indicator-icon-05)). 0.4 is the platform-neutral
layout with touch layers, and the targets Windows, macOS, Linux (XKB), Android (physical and on-screen keyboards),
iOS, ChromeOS and Keyman. The value of `kbl` changes only when the
format changes, not with each release of yakbd or the editor.

A 0.4 to 0.7 file stays valid as it is and becomes a 0.8 file by changing `"kbl"` and `"$schema"` to the 0.8
address above; a file that uses no member or kind of a later version may stay at its version. yakbd 0.11.0 and the
editor 0.11.0 read all five.

0.4 replaces the earlier previews 0.1 to 0.3, which are withdrawn: yakbd and the editor do not read them. An
older file becomes a 0.4 file by changing `"kbl"` to `"0.4"` and `"$schema"` to the 0.4 address above; it then
means what it meant before, apart from a few checks that 0.4 makes stricter, listed in
[Compatibility](./compatibility#04-is-a-reset).

What stays stable and how changes are announced: [Compatibility](./compatibility). What is tested and the
changelog: [Status and changelog](./status).

## The documents

| document | what it covers |
|---|---|
| [Specification](./format) | every field and what it means, the loss kinds, the validation rules |
| [Reference](./reference/) | every member with its type, default, allowed values and examples, generated from the schema |
| [Windows builds](./windows), [Windows installation](./windows-install) | how a file becomes a Windows layout DLL and how it is installed |
| [macOS builds](./macos) | how a file becomes a macOS layout bundle |
| [Linux (XKB) builds](./xkb) | how a file becomes an XKB layout and a Compose file |
| [Android physical keyboards](./android), [Android on-screen keyboard](./androidime) | how a file becomes a key character map, or an input method, as sources for your own app |
| [iOS builds](./ios) | how a file becomes the sources of one keyboard extension for your own app |
| [ChromeOS builds](./chromeos) | how a file becomes an input-method extension |
| [Keyman builds](./keyman) | how a file becomes a Keyman package |
| [QMK, VIA and Vial builds](./qmk), [Kanata builds](./kanata) | how a file becomes a QMK `keymap.json`, a VIA or Vial saved layout, or a Kanata `.kbd`, through the host table; how a `keymap.json` is read |
| [.dof files](./dof), [akl.gg files](./akl) | the cells, fingers and pins of `.dof` and akl.gg layout files |
| Coverage: [CLDR](./coverage/cldr-keyboard3), [Windows](./coverage/windows), [macOS](./coverage/macos), [XKB](./coverage/xkb), [Android .kcm](./coverage/kcm), [ChromeOS](./coverage/chromeos), [Keyman .kmn](./coverage/kmn), [Keyman touch layouts](./coverage/keymantouch), [kbdgen](./coverage/kbdgen), [QMK, VIA and Vial](./coverage/qmk), [Kanata](./coverage/kanata), [.dof](./coverage/dof), [akl.gg](./coverage/akl) | every part of each format and where it goes in `.kbl.json` |
| [Design decisions](./decisions) | the decisions behind the format, numbered, each with its reason |
| [Compatibility](./compatibility) | what 0.x promises |
| [The documentation as plain files](./ai-tools) | the whole format documentation as one Markdown file or one JSON file |
