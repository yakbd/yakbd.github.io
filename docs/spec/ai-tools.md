---
title: Using the docs with AI tools
description: "The .kbl.json documentation as plain Markdown and JSON for language models and coding agents: llms.txt, one-file documentation, the JSON bundle and the Markdown copy of every page."
---

# Using the docs with AI tools

Everything on this site is also published in forms that a language model or a coding agent can read in one
request, without a browser. They hold the same text as the pages, generated from the same sources at the same
commit, and every `.kbl.json` example in them is checked against the schema.

## Start here: `/llms.txt`

[`https://yakbd.github.io/llms.txt`](/llms.txt) is the index of the site in the [llms.txt](https://llmstxt.org/)
format: a short summary, then every page with one line on what it holds. Its first section, "Start here to edit a
layout", lists the few pages a model reads before it changes a file, with their size in tokens; the next one lists
the files about the format. Give an agent this one address and it can find the rest.

[Recipes for models](./recipes) is the page those lists start with: what to read, what to ask the person (which
targets, which language), and how to check the result.

## The format in one file

| file | what it holds | use it when |
|---|---|---|
| [`/spec/llms-full.txt`](/spec/llms-full.txt) | the recipes for models, the specification, the [reference](./reference/) of every member with all its examples, the build rules of each target and the compatibility rules, as one Markdown file; each part starts with its title and the address of its page | the agent can search a file, or the model's context holds about 260k tokens |
| [`/spec/llms-small.txt`](/spec/llms-small.txt) | the recipes for models, the specification without its two long tables, the Windows encoding limits, and every member with its type, rules and one example; not the other build rules of the targets | the context is small, or as a first read |
| [`/spec/kbl-docs.json`](/spec/kbl-docs.json) | the same content as one JSON document (below) | a program or an agent looks things up instead of reading |
| [`/spec/kbl-docs.schema.json`](/spec/kbl-docs.schema.json) | the JSON Schema of `kbl-docs.json` | you parse the bundle in code |
| [`kbl.schema.json`](https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json) | the JSON Schema of a `.kbl.json` 0.4 file (draft 2020-12) | an editor or a validator checks a file's structure |

The files describe the current version of the format, 0.4. The specification's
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

- `schema`: the published JSON Schema of `.kbl.json` 0.4, unchanged; `schemaId` is its address.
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
  [`kbl.known-values.json`](https://yakbd.github.io/kbl-spec/schema/0.4/kbl.known-values.json) beside the schema.

For example, to print what the specification says about `keys.*.output` and its examples, with Node.js 22:

```sh
node -e '
fetch("https://yakbd.github.io/spec/kbl-docs.json").then((r) => r.json()).then((docs) => {
  const f = docs.fields.find((f) => f.path === "keys.*.output");
  console.log(f.type, "-", f.description, "\n" + f.doc);
  for (const e of f.examples) console.log(e.valid ? "valid:  " : "invalid:", JSON.stringify(e.json), e.note ?? "");
});'
```

## Pointing a tool at the docs

- **Any agent that can fetch a URL** (Claude Code, Cursor, Copilot, …): give it `https://yakbd.github.io/llms.txt`,
  or put `https://yakbd.github.io/spec/llms-full.txt` into its context for work on `.kbl.json` files.
- **[GitMCP](https://github.com/idosal/git-mcp)** turns a GitHub repository into an MCP server without an install:
  `https://gitmcp.io/yakbd/kbl-spec` serves the specification's repository to an MCP client.
- **[Context7](https://context7.com/)** can index a library from an `llms.txt`, `llms-full.txt` or `llms-small.txt`
  address; `https://yakbd.github.io/spec/llms-full.txt` is the one to give it for the format.

YAKBD runs no MCP server of its own: the site is static, and the files above are all there is.

## Checking what a model wrote

A model can write a file that looks right and is not. Check every generated `.kbl.json` file for each target
you build:

```sh
yakbd validate -target windows my-layout.kbl.json
yakbd validate -target macos my-layout.kbl.json
```

With `-target`, `yakbd validate` runs that target's build rules without writing anything, so it reports what
`yakbd compile` would stop on. Without `-target` it checks the format only: the schema and the rules a schema
cannot express ([Validation rules beyond the schema](./format#19-validation-rules-beyond-the-schema)); a file can
pass that and still fail every build. The report names each problem with its path in the file, which is the text to
give back to the model. The `tests` in a file are run by yakbd from 0.5.0; earlier versions do not run them.
