---
title: The documentation as plain files
description: "The .kbl.json documentation as plain Markdown and JSON: llms.txt, one-file documentation, the JSON bundle and the Markdown copy of every page."
---

# The documentation as plain files

Everything on this site is also published as plain Markdown and JSON files, each readable in one request without a
browser. They hold the same text as the pages, generated from the same sources at the same commit, and every
`.kbl.json` example in them is checked against the schema.

## Start here: `/llms.txt`

[`https://yakbd.github.io/llms.txt`](/llms.txt) is the index of the site in the [llms.txt](https://llmstxt.org/)
format: a short summary, then every page with one line on what it holds. Its first section, "Start here to edit a
layout", lists the few pages to read before changing a file, with their size in tokens. The next one lists the files
about the format. Every other file is linked from it.

[Editing recipes](./recipes) is the page those lists start with: what to read, what to ask the person (which
targets, which language), and how to check the result.

## The format in one file

| file | what it holds |
|---|---|
| [`/spec/llms-full.txt`](/spec/llms-full.txt) | the editing recipes, the specification, the [reference](./reference/) of every member with all its examples, the build rules of each target and the compatibility rules, as one Markdown file; each part starts with its title and the address of its page |
| [`/spec/llms-small.txt`](/spec/llms-small.txt) | the editing recipes, the specification without its two long tables, the Windows encoding limits, and every member with its type, rules and one example; not the other build rules of the targets |
| [`/spec/kbl-docs.json`](/spec/kbl-docs.json) | the same content as one JSON document (below) |
| [`/spec/kbl-docs.schema.json`](/spec/kbl-docs.schema.json) | the JSON Schema of `kbl-docs.json` |
| [`kbl.schema.json`](https://yakbd.github.io/kbl-spec/schema/0.12/kbl.schema.json) | the JSON Schema of a `.kbl.json` 0.12 file (draft 2020-12) |

The files describe the current version of the format, 0.12. The specification's
[release](https://github.com/yakbd/kbl-spec/releases/latest) carries the same files as fixed copies of that version,
with a `SHA256SUMS` file.

The whole site, guides and command reference included, is also one file: [`/llms-full.txt`](/llms-full.txt). It
leaves out the history pages ([Status and changelog](./status), [Design decisions](./decisions)).

## Every page as Markdown

Each page is also served as plain Markdown: add `.md` to its address. For a folder address ending in `/`, add
`index.md`.

| page | Markdown |
|---|---|
| `https://yakbd.github.io/spec/reference/keys` | `https://yakbd.github.io/spec/reference/keys.md` |
| `https://yakbd.github.io/spec/reference/` | `https://yakbd.github.io/spec/reference/index.md` |

Each page's HTML names its Markdown copy in a `<link rel="alternate" type="text/markdown">` element, and every link
inside the copies is a full address.

## The JSON bundle

`kbl-docs.json` (`"format": "kbl-docs/1"`) has these members:

- `schema`: the published JSON Schema of `.kbl.json` 0.12, unchanged, and `schemaId` is its address.
- `sections`: every section of the specification, the target documents, the coverage documents, the compatibility
  rules and the reference pages, each with its title, headings, page address, Markdown address and Markdown text.
- `fields`: every member of a file, with its JSON Schema pointer (`#/$defs/Key/properties/output`), its path
  (`keys.*.output`), type, whether it is required, its default and allowed values, a one-line description, a longer
  text, the specification sections that define it, and its examples. Each example says whether it is valid; the
  invalid ones show common mistakes, with a note on why they fail.
- `examples`: the complete example files, with the paths each one covers.
- `lossKinds`: every kind of loss a build can report, with its family, default severity and meaning.
- `knownValues`: the lists of known values (Windows LANGIDs, virtual keys, keyboard types), each value with an
  English label; `fields[].knownValues` names the list of a field. A list gives names only: the schema decides what
  is valid. The same lists, keyed by schema pointer, are
  [`kbl.known-values.json`](https://yakbd.github.io/kbl-spec/schema/0.12/kbl.known-values.json) beside the schema.

## Checking a file

A file can look right and still not build. Check every `.kbl.json` file for each target it adds:

```sh
yakbd validate -target windows my-layout.kbl.json
yakbd validate -target macos my-layout.kbl.json
```

With `-target`, `yakbd validate` runs that target's build rules without writing anything, so it reports what
`yakbd compile` would stop on. Without `-target` it checks the format only: the schema and the rules a schema
cannot express ([Validation rules beyond the schema](./format#19-validation-rules-beyond-the-schema)). A file can
pass that and still fail the build of a target. The report names each problem with its path in the file. `yakbd validate`
also runs the `tests` in a file.
