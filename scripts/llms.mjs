// Finishes the files for AI tools after `vitepress build` (called from buildEnd in docs/.vitepress/config.mts).
// vitepress-plugin-llms writes a Markdown copy of every page (`<route>.md`, `<folder>.md` for a folder's index page)
// and /llms-full.txt. This script:
// - makes every link in those files absolute (https://yakbd.github.io/...), so it still works out of context;
// - also serves each folder's index page at `<folder>/index.md` (the address the format files use);
// - writes /llms.txt (https://llmstxt.org/) from the sidebar: the format files first, then every page with its
//   description, the history pages under "Optional".
// scripts/check-links.mjs then checks every yakbd.github.io address in these files.
import { copyFile, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, posix } from "node:path";

export const site = "https://yakbd.github.io";

async function* walk(dir, rel = "") {
  for (const e of await readdir(join(dir, rel), { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) yield* walk(dir, r);
    else yield r;
  }
}

// The page route of a Markdown copy: "spec/reference.md" -> "/spec/reference/" when that is a folder's index page.
function routeOf(dist, md) {
  const base = md.slice(0, -3);
  if (base === "index") return "/";
  return existsSync(join(dist, base, "index.html")) ? `/${base}/` : `/${base}`;
}

// Links outside code: inline `](href)` and reference definitions `[x]: href`.
function absolutize(markdown, route) {
  let fence = null;
  const abs = (href) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//") || href.startsWith("#")) return href;
    return new URL(href, site + route).href;
  };
  return markdown
    .split("\n")
    .map((line) => {
      const f = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (f) {
        if (!fence) fence = f[1];
        else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = null;
        return line;
      }
      if (fence) return line;
      line = line.replace(/^(\s{0,3}\[[^\]]+\]:\s*)(\S+)/, (_, a, h) => a + abs(h));
      // skip code spans: split on backtick runs and rewrite only the text between them
      return line
        .split(/(`+[^`]*`+)/)
        .map((part, i) =>
          i % 2 ? part : part.replace(/\]\((<?)([^)\s>]+)(>?)((?:\s+"[^"]*")?)\)/g, (_, lt, h, gt, t) => `](${lt}${abs(h)}${gt}${t})`),
        )
        .join("");
    })
    .join("\n");
}

const frontmatter = (text) => {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const data = {};
  for (const line of m?.[1].split(/\r?\n/) ?? []) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].startsWith('"') ? JSON.parse(kv[2]) : kv[2];
  }
  return data;
};

const tokens = async (dist, file) => Math.round((await stat(join(dist, file))).size / 4000);
const size = async (dist, file) => `${Math.round((await stat(join(dist, file))).size / 1000).toLocaleString("en")} kB`;

export async function finishLlmFiles({ dist, srcDir, nav, sidebar, history }) {
  // 1. Markdown copies: absolute links; folder index pages also at <folder>/index.md.
  const copies = [];
  for await (const file of walk(dist)) if (file.endsWith(".md")) copies.push(file);
  for (const file of copies) {
    const route = routeOf(dist, file);
    const text = await readFile(join(dist, file), "utf8");
    await writeFile(join(dist, file), absolutize(text, route));
    if (route.endsWith("/") && route !== "/") await copyFile(join(dist, file), join(dist, route.slice(1), "index.md"));
  }

  // 2. /llms-full.txt: one document per page, each starting with front matter whose first line is "url: <its .md copy>".
  const fullPath = join(dist, "llms-full.txt");
  const full = await readFile(fullPath, "utf8");
  const parts = full.split(/^(?=---\nurl: )/m).map((doc) => {
    const url = doc.match(/^---\nurl: (\S+)\n/)?.[1];
    if (!url) throw new Error(`llms-full.txt: a part without its url: ${doc.slice(0, 80)}`);
    return absolutize(doc, routeOf(dist, url.slice(site.length + 1)));
  });
  await writeFile(fullPath, parts.join(""));

  // 3. /llms.txt
  const mdUrl = (link) => {
    const path = link.split("#")[0];
    if (path === "/") return `${site}/index.md`;
    return path.endsWith("/") ? `${site}${path}index.md` : `${site}${path}.md`;
  };
  const description = async (link) => {
    const path = link.split("#")[0].replace(/^\//, "");
    for (const f of [path.endsWith("/") || path === "" ? `${path}index.md` : `${path}.md`, `${path}/index.md`]) {
      if (existsSync(join(srcDir, f))) return frontmatter(await readFile(join(srcDir, f), "utf8")).description;
    }
    throw new Error(`llms.txt: no page for sidebar link ${link}`);
  };
  // The section titles say "reference", "builds" and "coverage" already: drop that boilerplate from the lines.
  const short = (d) =>
    d
      ?.replace(/^Reference of [^:]+: /, "")
      .replace(/, with examples\.$/, ".")
      .replace(/^Normative rules for building a \.kbl\.json file into /, "rules for the build into ")
      .replace(/^Every part of (.+) and where it goes in \.kbl\.json\.$/, "$1: where each part goes.");
  const entry = async (text, link) => {
    const d = short(await description(link));
    return `- [${text}](${mdUrl(link)})${d ? `: ${d}` : ""}`;
  };

  // Each page is listed once: the Start-here pages and the Format section's pages are not repeated below.
  const seen = new Set(["/spec/", "/spec/format", "/spec/reference/", "/spec/ai-tools"]);

  // The pages to read before editing a layout (the list of /spec/recipes, with its "skip when" notes), with
  // their size in tokens (bytes / 4, a rough estimate).
  const mdFile = (link) => mdUrl(link).slice(site.length + 1);
  const startHere = [
    ["Editing recipes", "/spec/recipes", "what to read, ask and check; layer matching, Caps Lock fallback and the Windows build rules in brief"],
    ["Compatibility", "/spec/compatibility", "0.12 is a reset: a file of 0.4 to 0.8 is brought to 0.12 by hand; what 0.12 promises", "the file says `\"kbl\": \"0.12\"`"],
    ["metadata", "/spec/reference/metadata", "`id`, name, authors, attribution, copyright", "steps 6 and 8 of the recipe answer what you change"],
    ["hardware", "/spec/reference/hardware", "layers, modifiers, Caps Lock, bindings"],
    ["deadKeys", "/spec/reference/dead-keys", "dead keys", "you add or change no dead key"],
    ["positions and forms", "/spec/reference/positions-forms", "the physical keys", "you add no physical key"],
    ["Windows guide", "/guide/windows", "building, choosing `langId`, the name Windows shows and the taskbar indicator", "the file keeps its `langId` or none is wanted, and its name and icon stay"],
    ["Known values", "/spec/reference/known-values", "the Windows LANGIDs and the layout DLL names Windows ships; search it for the language or the name, do not read it whole", "the file keeps its `langId` and `dllName`, or the layout is not built for Windows"],
  ];
  const startLines = [];
  let startTotal = 0;
  let startNeeded = 0;
  for (const [text, link, what, skip] of startHere) {
    seen.add(link);
    const t = await tokens(dist, mdFile(link));
    startTotal += t;
    if (!skip) startNeeded += t;
    startLines.push(`- [${text}](${mdUrl(link)}): ${what} (≈${t}k tokens${skip ? `; skip when ${skip}` : ""})`);
  }
  startTotal += Math.round(15 / 4); // this file, about 15 kB
  startNeeded += Math.round(15 / 4);
  const out = [
    "# YAKBD",
    "",
    "> YAKBD is an open-source keyboard layout designer. One `.kbl.json` file (an open JSON format, version 0.12) defines a layout. Its `targets` member adds the build targets and file formats it is built for, each a translation with its own settings that reports what it loses. Only an added target is built (`{}` adds one with its default rules), and a build for any other target is refused with `target.notAdded`. The targets are Windows, macOS, Linux, Android, iOS, ChromeOS and Keyman, QMK, VIA, Vial and Kanata for programmable keyboards, and `.klc`, CLDR, `.dof`, akl.gg and kbdgen files. The `yakbd` command-line tool converts, checks and builds it, and the YAKBD Editor edits it on the desktop.",
    "",
    "Every page is also served as Markdown (`<address>.md`, a folder `<folder>/index.md`). The links below point there, each page once. The specification (`/spec/format`) is normative; the reference pages are generated from the schema. `yakbd validate <file>` checks the format and runs the file's `tests`. `yakbd validate -target <target> <file>` also checks that it builds for that added target.",
    "",
    "## Start here to edit a layout",
    "",
    `Read these pages in this order before you change a \`.kbl.json\` file: about ${startTotal}k tokens with this file, ${startNeeded}k when every "skip when" applies.`,
    "",
    ...startLines,
    "",
    "## Format (.kbl.json)",
    "",
    `- [Complete format documentation](${site}/spec/llms-full.txt): recipes, specification, every member with all examples, every target's build rules, in one file (≈${await tokens(dist, "spec/llms-full.txt")}k tokens)`,
    `- [Short format documentation](${site}/spec/llms-small.txt): recipes, specification, every member with one example, Windows encoding limits (≈${await tokens(dist, "spec/llms-small.txt")}k tokens)`,
    `- [Format documentation as JSON](${site}/spec/kbl-docs.json): the same as one JSON document, every field with its schema pointer (${await size(dist, "spec/kbl-docs.json")}); its schema: [kbl-docs.schema.json](${site}/spec/kbl-docs.schema.json)`,
    `- [JSON Schema 0.12](${site}/kbl-spec/schema/0.12/kbl.schema.json): checks the structure of a 0.12 file; also its \`$id\``,
    await entry("The .kbl.json format", "/spec/"),
    await entry("Specification", "/spec/format"),
    await entry("Reference", "/spec/reference/"),
    await entry("The documentation as plain files", "/spec/ai-tools"),
  ];
  const optional = [];
  for (const { text: navText, link: navLink } of nav) {
    const key = Object.keys(sidebar).find((k) => navLink.startsWith(k));
    if (!key) continue;
    for (const group of sidebar[key]) {
      const lines = [];
      for (const item of group.items) {
        if (!item.link.startsWith("/") || item.link.includes("#")) continue;
        const link = item.link;
        if (seen.has(link)) continue;
        seen.add(link);
        const line = await entry(item.text, link);
        (history.includes(link) ? optional : lines).push(line);
      }
      if (!lines.length) continue;
      const title = group.text === navText ? navText : `${navText}: ${group.text}`;
      out.push("", `## ${title}`, "", ...lines);
    }
  }
  out.push(
    "",
    "## Optional",
    "",
    ...optional,
    `- [The whole site in one file](${site}/llms-full.txt): every page above except the history pages (${await size(dist, "llms-full.txt")})`,
    "- [Source repositories](https://github.com/yakbd): kbl-spec (format), yakbd-cli (tool), yakbd-gui (editor), yakbd.github.io (this site)",
    "",
  );
  await writeFile(join(dist, "llms.txt"), out.join("\n"));
}
