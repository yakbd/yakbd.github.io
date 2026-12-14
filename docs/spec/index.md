---
title: The .kbl.json format
description: "Overview of the .kbl.json keyboard-layout format, version 0.12: the layout and the targets a file adds, an example, how to validate a file, and the documents."
---

# The .kbl.json format

`.kbl.json` is an open JSON format for keyboard layouts. One file defines one layout: what each key types with each
combination of modifier keys, the dead keys (accent keys that change the next key pressed), and how the layout
behaves while a person types. Next to that, the file names the targets it is built for, each with its own settings.
The `yakbd` tool converts layouts to and from it and builds each added target.

## The layout and its targets

Every platform has its own layout format: Windows a DLL, usually made from an MSKLC `.klc` file; macOS a
`.keylayout` file; Linux XKB symbols and Compose files; Android a key character map or an input method; iOS a
keyboard extension; Keyman its own keyboard source; a QMK keyboard a `keymap.json`. Each can express things the
others cannot.

A `.kbl.json` file has two parts:

- **The layout** (the core) is platform-neutral and holds everything a
  [CLDR Keyboard 3.0](https://www.unicode.org/reports/tr35/tr35-keyboards.html) file holds: the format is a superset
  of it.
- **The targets** are the members of `targets`, one per build target or file format the file adds
  (`targets.windows`, `targets.macos`, `targets.qmk`, `targets.dof` and the others). Only an added target is built
  or written, and `{}` adds one. Each target is a translation of the layout into its own format: it loses what that
  format cannot express, and its member holds the settings only it reads. Where a member is silent, that target's
  documented default rules apply.

For every target:

- **Losses are reported.** When a target cannot hold part of a layout, the tool lists what was dropped or
  changed, by kind of loss. The file says per kind whether that is an error, a warning or fine (`onLoss`).
- **Files are self-contained.** The layout data never refers to another file.
- **Defaults can be written into the file.** `yakbd pin` writes the result of every default rule of an added target
  into the file, which then states every choice of that target itself.

## A small example

An excerpt of [`minimal-qwerty.kbl.json`](https://github.com/yakbd/kbl-spec/blob/main/examples/minimal-qwerty.kbl.json),
shortened (`…` marks what is left out):

```json
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json",
  "kbl": "0.12",
  "metadata": {
    "id": "en-t-k0-kblmin",
    "name": "Minimal QWERTY (example)",
    "version": "0.1.0",
    "license": "MIT-0",
    …
  },
  "positions": {
    "Escape": { "scanCode": "01" },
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
    "windows": {
      "registration": { "langId": "0409" },
      "keys": { "Escape": { "name": "Esc" }, … }
    }
  }
}
```

- `metadata.id` is a BCP 47 language tag, the kind of identifier CLDR uses for its keyboards.
- `positions` names the physical keys (the W3C `KeyboardEvent.code` names) with the scan code each one sends.
- `hardware.layers` lists the layers of a physical keyboard. `modifiers` says which modifier sets select a layer
  (each inner array is one set held together; `[[]]` is no modifier), and `bindings` what each key types there.
- `targets.windows` adds the one target of this file, Windows, with its language id and the names of a few keys.
  Everything else a Windows build needs comes from the [Windows default rules](./windows), and the build reports
  each default it used. A build for any other target is refused until the file adds it.

More [example files](./reference/examples) show AltGr and dead keys, a layout imported from CLDR, most Windows
features, the macOS Option layer, Linux Caps Lock handling and touch layouts. Each [reference](./reference/) page
has one more, with the lines it is about marked.

## Every member

The [reference](./reference/) has one entry for every member of a file: its type, whether it is required, its
default, the values it allows, what it means, and examples. It is generated from the schema's source, and every
example in it is checked against the schema in the specification's tests. The [specification](./format) remains the
normative text: where the two differ, the specification wins.

## Validating a file

The JSON Schema (draft 2020-12) of the format is published at its own address, which is also its `$id` and the
value of `$schema` in a file:

- `https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json` (0.12)
- `https://yakbd.github.io/kbl-spec/schema/latest/kbl.schema.json` serves the newest version and moves with each
  new minor version, so name the versioned address in a file's `$schema`.

The schema is also attached, with a `SHA256SUMS` file and the [documentation as plain files](./ai-tools), to the
specification's [release](https://github.com/yakbd/kbl-spec/releases/latest). To self-host it, serve the
file unchanged: its `$id` stays the canonical address.

`yakbd validate my-layout.kbl.json` checks the schema and every rule beyond it
([Validation rules beyond the schema](./format#19-validation-rules-beyond-the-schema)). The schema checks the
structure; those rules relate parts of a file to each other (a key that names a dead key needs that dead key in the
same file). `yakbd validate -target <target> my-layout.kbl.json` also checks the build of one added target and lists
what it loses.

## Versions

The format is **0.12**, a reset: it replaces the versions 0.4 to 0.8, which are withdrawn. yakbd and the editor
read 0.12 files only, from their version 0.12.0 on. The numbers 0.9 to 0.11 are not used. What changed from 0.8:

- A target is built or written only when the file adds it under `targets`; in 0.8 every target could be built from
  every file. A build for a target the file does not add is refused with `target.notAdded`.
- Each target and file format has one member of its own (`targets.via`, `targets.vial` and `targets.kbdgen` are new),
  and `targets` holds nothing else: the host table is the top-level `hostLayout`.
- Data that only one target reads is in that target's member: the key names of Windows in
  `targets.windows.keys.<p>.name`, the year and link of `.dof` in `targets.dof.year` and `targets.dof.link`.
- An import adds the member of its source format and no other.

There is no conversion tool. A file of an earlier version is brought to 0.12 by hand: `"kbl": "0.12"` and the 0.12
`$schema`, a member for each target it builds, and the moved members ([Editing recipes](./recipes)). The value of
`kbl` changes only when the format changes, not with each release of yakbd or the editor.

[Compatibility](./compatibility) says what stays stable and how changes are announced.
[Status and changelog](./status) says what is tested and has the changelog.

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
| [Compatibility](./compatibility) | what 0.x promises, and the reset of 0.12 |
| [The documentation as plain files](./ai-tools) | the whole format documentation as one Markdown file or one JSON file |
