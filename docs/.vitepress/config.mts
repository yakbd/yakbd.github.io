import { defineConfig, type DefaultTheme } from "vitepress";
import { slug } from "github-slugger";
import llmstxt from "vitepress-plugin-llms";
import { finishLlmFiles } from "../../scripts/llms.mjs";
import sources from "../../sources.json" with { type: "json" };

// A sidebar entry for a page fetched from another repository (sources.json "pages"): its title and route.
function page(out: string, text?: string) {
  const p = sources.pages.find((p) => p.out === out);
  if (!p) throw new Error(`config.mts: ${out} is not a page in sources.json`);
  return { text: text ?? p.title, link: "/" + out.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "") };
}

const nav = [
  { text: "Guide", link: "/guide/", activeMatch: "^/guide/" },
  { text: "Editor", link: "/editor/", activeMatch: "^/editor/" },
  { text: "Format", link: "/spec/", activeMatch: "^/spec/" },
  { text: "CLI reference", link: "/cli/", activeMatch: "^/cli/" },
  { text: "What's new", link: "/releases" },
];

const sidebar: DefaultTheme.Sidebar = {
  "/guide/": [
    {
      text: "Get started",
      items: [
        { text: "Install", link: "/guide/" },
        { text: "Quick start", link: "/guide/quick-start" },
      ],
    },
    {
      text: "Windows",
      items: [
        { text: "Windows", link: "/guide/windows" },
        page("guide/migrating-from-msklc.md"),
        page("guide/recover-a-layout.md"),
        page("guide/windows-security-prompts.md"),
      ],
    },
    { text: "macOS", items: [page("guide/macos.md")] },
    { text: "Linux", items: [page("guide/linux.md")] },
    {
      text: "Phones, tablets and more",
      items: [
        page("guide/android.md"),
        page("guide/ios.md"),
        page("guide/chromeos.md"),
        page("guide/keyman.md"),
      ],
    },
    {
      text: "Programmable keyboards and Kanata",
      items: [page("guide/qmk.md"), page("guide/via.md"), page("guide/kanata.md")],
    },
    {
      text: "More",
      items: [
        page("guide/updates.md"),
        page("guide/code-signing-policy.md"),
        { text: "What's new", link: "/releases" },
        { text: "Contributing", link: "/contributing" },
      ],
    },
  ],
  "/editor/": [
    {
      text: "Editor",
      items: [
        { text: "YAKBD Editor", link: "/editor/" },
        { text: "Install", link: "/guide/#download" },
        page("editor/targets.md"),
        page("editor/touch.md"),
        page("editor/json-page.md"),
        page("editor/building.md"),
        page("editor/verified.md"),
        page("editor/code-signing-policy.md"),
      ],
    },
    {
      text: "On GitHub",
      items: [{ text: "yakbd-gui", link: "https://github.com/yakbd/yakbd-gui" }],
    },
  ],
  "/spec/": [
    {
      text: "Format",
      items: [
        { text: "Overview", link: "/spec/" },
        page("spec/format.md"),
        page("spec/compatibility.md"),
        { text: "The documentation as plain files", link: "/spec/ai-tools" },
        page("spec/recipes.md"),
        page("spec/status.md"),
        page("spec/decisions.md"),
      ],
    },
    {
      text: "Reference",
      collapsed: false,
      items: [
        page("spec/reference/index.md", "All members"),
        page("spec/reference/metadata.md", "metadata"),
        page("spec/reference/settings.md", "settings"),
        page("spec/reference/positions-forms.md", "positions, forms"),
        page("spec/reference/modifiers.md", "customModifiers"),
        page("spec/reference/keys.md", "keys"),
        page("spec/reference/hardware.md", "hardware"),
        page("spec/reference/touch.md", "touch"),
        page("spec/reference/dead-keys.md", "deadKeys"),
        page("spec/reference/gestures.md", "flicks"),
        page("spec/reference/displays.md", "displays"),
        page("spec/reference/variables-transforms.md", "variables, transforms"),
        page("spec/reference/tests.md", "tests"),
        page("spec/reference/on-loss.md", "onLoss, loss kinds"),
        page("spec/reference/extensions.md", "extensions, cldrSpecial"),
        page("spec/reference/types.md"),
        page("spec/reference/examples.md"),
        page("spec/reference/known-values.md"),
      ],
    },
    {
      text: "Reference: targets",
      collapsed: true,
      items: [
        page("spec/reference/targets-windows.md", "targets.windows"),
        page("spec/reference/targets-klc.md", "targets.klc"),
        page("spec/reference/targets-cldr.md", "targets.cldr"),
        page("spec/reference/targets-macos.md", "targets.macos"),
        page("spec/reference/targets-xkb.md", "targets.xkb"),
        page("spec/reference/targets-android.md", "targets.android"),
        page("spec/reference/targets-androidime.md", "targets.androidime"),
        page("spec/reference/targets-ios.md", "targets.ios"),
        page("spec/reference/targets-chromeos.md", "targets.chromeos"),
        page("spec/reference/targets-keyman.md", "targets.keyman"),
        page("spec/reference/targets-qmk.md", "targets.hostLayout, targets.qmk"),
        page("spec/reference/targets-kanata.md", "targets.kanata"),
        page("spec/reference/targets-dof.md", "targets.dof"),
        page("spec/reference/targets-akl.md", "targets.akl"),
      ],
    },
    {
      text: "Targets",
      items: [
        page("spec/windows.md"),
        page("spec/windows-install.md"),
        page("spec/macos.md"),
        page("spec/xkb.md"),
        page("spec/android.md"),
        page("spec/androidime.md"),
        page("spec/ios.md"),
        page("spec/chromeos.md"),
        page("spec/keyman.md"),
        page("spec/qmk.md"),
        page("spec/kanata.md"),
        page("spec/dof.md"),
        page("spec/akl.md"),
      ],
    },
    {
      text: "Coverage",
      items: [
        page("spec/coverage/cldr-keyboard3.md", "CLDR Keyboard 3.0"),
        page("spec/coverage/windows.md", "Windows"),
        page("spec/coverage/macos.md", "macOS"),
        page("spec/coverage/xkb.md", "Linux (XKB)"),
        page("spec/coverage/kcm.md", "Android (.kcm)"),
        page("spec/coverage/chromeos.md", "ChromeOS"),
        page("spec/coverage/kmn.md", "Keyman (.kmn)"),
        page("spec/coverage/keymantouch.md", "Keyman touch layouts"),
        page("spec/coverage/kbdgen.md", "kbdgen bundles"),
        page("spec/coverage/qmk.md", "QMK, VIA and Vial"),
        page("spec/coverage/kanata.md", "Kanata"),
        page("spec/coverage/dof.md", ".dof"),
        page("spec/coverage/akl.md", "akl.gg"),
      ],
    },
    {
      text: "On GitHub",
      items: [
        { text: "JSON Schema 0.8", link: "https://yakbd.github.io/kbl-spec/schema/0.8/kbl.schema.json" },
        { text: "JSON Schema 0.7", link: "https://yakbd.github.io/kbl-spec/schema/0.7/kbl.schema.json" },
        { text: "JSON Schema 0.5", link: "https://yakbd.github.io/kbl-spec/schema/0.5/kbl.schema.json" },
        { text: "JSON Schema 0.4", link: "https://yakbd.github.io/kbl-spec/schema/0.4/kbl.schema.json" },
        { text: "Examples", link: "https://github.com/yakbd/kbl-spec/tree/main/examples" },
        { text: "kbl-spec", link: "https://github.com/yakbd/kbl-spec" },
      ],
    },
  ],
  "/cli/": [
    {
      text: "CLI reference",
      items: [
        page("cli/index.md"),
        page("cli/targets.md"),
        page("cli/report-file.md"),
        page("cli/kbdgen.md"),
        page("cli/dof-akl.md"),
        page("cli/github-actions.md"),
      ],
    },
    {
      text: "Windows",
      items: [
        page("cli/installer.md"),
        page("cli/installer-cli.md"),
        page("cli/cldr.md"),
        page("cli/dll-import.md"),
      ],
    },
    {
      text: "Releases",
      items: [page("cli/release.md"), { text: "What's new", link: "/releases" }],
    },
    {
      text: "On GitHub",
      items: [{ text: "yakbd-cli", link: "https://github.com/yakbd/yakbd-cli" }],
    },
  ],
};

// Pages that are history, not documentation: under "Optional" in /llms.txt and not in /llms-full.txt.
const history = ["/spec/status", "/spec/decisions"];

export default defineConfig({
  lang: "en",
  title: "YAKBD",
  titleTemplate: ":title · YAKBD",
  description:
    "YAKBD is an open-source keyboard layout designer: design a layout once in an open format and build native, installable keyboards for Windows, macOS, Linux, Android, iOS, ChromeOS and Keyman.",
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ["link", { rel: "icon", type: "image/png", href: "/icon.png" }],
    ["meta", { name: "theme-color", content: "#fbf7f1", media: "(prefers-color-scheme: light)" }],
    ["meta", { name: "theme-color", content: "#1b1613", media: "(prefers-color-scheme: dark)" }],
  ],
  markdown: {
    // Heading ids as GitHub makes them, so links written for GitHub ("SPEC.md#173-loss-kinds") work here too.
    anchor: { slugify: (s: string) => slug(s) },
    // The pages fetched from the other repositories are plain Markdown: a "<file>" in their text is text, not HTML,
    // and nothing in them is a Vue template (the v-pre container is added here, not in the file, so the Markdown
    // copies of the pages for AI tools stay plain Markdown).
    config(md) {
      const fetched = new Set(sources.pages.map((p) => p.out));
      const parse = md.parse.bind(md);
      md.parse = (src, env) => {
        if (!fetched.has(env?.relativePath)) return parse(src, env);
        md.set({ html: false });
        try {
          const fm = src.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0] ?? "";
          return parse(`${fm}::: v-pre\n\n${src.slice(fm.length)}\n\n:::\n`, env);
        } finally {
          md.set({ html: true });
        }
      };
    },
  },
  vite: {
    // Markdown copies of every page and /llms-full.txt; /llms.txt is written by scripts/llms.mjs in buildEnd.
    plugins: [
      llmstxt({
        domain: "https://yakbd.github.io",
        generateLLMsTxt: false,
        // Fetched pages name placeholders such as <special> in plain text: keep every character of the source.
        stripHTML: false,
        ignoreFilesPerOutput: { llmsFullTxt: history.map((h) => `${h.slice(1)}.md`) },
      }),
    ],
  },
  async buildEnd(siteConfig) {
    await finishLlmFiles({ dist: siteConfig.outDir, srcDir: siteConfig.srcDir, nav, sidebar, history });
  },
  themeConfig: {
    logo: { src: "/icon.png", alt: "" },
    nav,
    sidebar,
    outline: { level: [2, 3], label: "On this page" },
    socialLinks: [{ icon: "github", link: "https://github.com/yakbd", ariaLabel: "YAKBD on GitHub" }],
    search: { provider: "local" },
    footer: {
      message: "Free and open source under the MIT-0 licence.",
      copyright: "The YAKBD contributors",
    },
  },
});
