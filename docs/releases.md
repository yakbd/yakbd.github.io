---
title: What's new
description: "One short entry per release of yakbd, the YAKBD Editor and the format specification, newest first."
---

# What's new

One short entry per release, newest first. Downloads are always on the latest release pages:
[yakbd](https://github.com/yakbd/yakbd-cli/releases/latest) (the tool) and
[YAKBD Editor](https://github.com/yakbd/yakbd-gui/releases/latest); how to install them is in [Install](/guide/).
The format's own changelog is [Status and changelog](/spec/status).

## yakbd 0.5.0, YAKBD Editor 0.5.0, format 0.4.1 (2026-11-30): known values, langId optional, tests that run

The format stays 0.4 (`"kbl": "0.4"`, the same schema file): 0.4.1 adds data and documentation, and every 0.4 file
keeps its meaning.

- **Known values.** Lists of the values some fields take, with their names: Windows language ids (`0438` is
  Faroese), virtual keys and keyboard types. The editor offers them in a list you can type into and shows the name
  of the value you typed; yakbd names them in its messages. [Known values](/spec/reference/known-values)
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
- **Recipes for language models**: the pages to read first and how to edit an existing layout.
  [Recipes](/spec/recipes)

## 0.4.0 (2026-11-30): a fresh start, update checks, the format reference

yakbd 0.4.0, YAKBD Editor 0.4.0 and the format specification 0.4.0, released together. From here on each one
gets its own version numbers: a fix of yakbd can be 0.4.1 without a new editor or format.

- **A fresh start.** The 0.1 to 0.3 previews are withdrawn: their releases are removed, and yakbd and the editor
  read only format 0.4. Format 0.4 has the shapes of 0.3, so an older file becomes a 0.4 file by changing `"kbl"`
  to `"0.4"` and `"$schema"` to the 0.4 schema address; a few checks are now stricter.
  [Compatibility](/spec/compatibility#04-is-a-reset)
- **Update checks.** yakbd, the editor and the setup wizards tell you when a newer release exists and link to it;
  they never download anything themselves and send nothing about you. Each can be turned off.
  [Update checks](/guide/updates)
- **The format reference.** Every member of a `.kbl.json` file has its own entry with its type, default, allowed
  values and examples, each checked against the schema. [Reference](/spec/reference/)
- **Docs for AI tools.** [`/llms.txt`](/llms.txt), the whole format documentation as one Markdown file or one JSON
  file, and a Markdown copy of every page. [Using the docs with AI tools](/spec/ai-tools)
