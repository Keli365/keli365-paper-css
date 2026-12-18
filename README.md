<div align="center">

# Keli365 Paper

**A print-ready, WYSIWYG CSS theme for Obsidian &amp; Typora**

One paper-white palette. One set of margins. One card language that survives PDF export.
Typography first — colour only where it carries meaning.

[![Obsidian](https://img.shields.io/badge/Obsidian-1.5%2B-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)
[![Typora](https://img.shields.io/badge/Typora-1.8%2B-2563EB?logo=typora&logoColor=white)](https://typora.io)
[![License](https://img.shields.io/badge/License-MIT-E0623A)](./LICENSE)
[![Made with CSS](https://img.shields.io/badge/Made%20with-CSS-1572B6?logo=css3&logoColor=white)](./theme.css)

**English** · **[简体中文](./README.zh-CN.md)** · **[繁體中文](./README.zh-TW.md)** · [Features](#features) · [Install](#installation) · [Callouts](#callout-syntax) · [Changelog](./CHANGELOG.md)

<img src="./screenshot.png" alt="Keli365 Paper — light and dark side by side" width="100%">

</div>

---

## What this is

`Keli365 Paper` is a **CSS theme**, not a plugin and not an app. It ships two stylesheets built from the same design tokens:

| File | For | What it styles |
| --- | --- | --- |
| [`theme.css`](./theme.css) | **Obsidian** | Reading view, Live Preview, PDF export |
| [`typora/keli365-paper.css`](./typora/keli365-paper.css) | **Typora** | Editor, source mode, HTML export, PDF export |

Because both files are generated from one palette, a note looks the same whether you write it in Typora or read it in Obsidian.

## Features

### WYSIWYG A4 PDF export

Typora's writing card is pinned to **210 mm** — the real A4 width — with 16 mm side margins. Screen and print share the same column width, so text wraps at exactly the same word in both. No reflow, no orphaned headings, no clipped code.

<div align="center">
<img src="./screenshots/typora-pdf-wysiwyg.png" alt="Typora screen vs A4 PDF output" width="100%">
</div>

### Vibrant 5-colour callouts, clean blockquotes

Five saturated callout families — **Note / Tip / Important / Warning / Caution** — each with its own tinted card, hairline border and solid colour pill. A plain `>` blockquote stays a pure tinted block with no invented label, so the visual weight of a callout means something.

### Flat monospace code blocks

One flat surface, classic CodeMirror syntax colours, `1.75` line height, `14px 18px` padding. No stripes, no gradients, nothing that turns to mud on paper. In Obsidian's reading view code blocks **expand to full height instead of scrolling**, and long code is allowed to break across pages when printed.

### Dual light &amp; dark, with paper-white print fallback

Dark mode is a warm charcoal, not a black hole. All dark tokens live inside `@media screen`, so **printing from dark mode silently falls back to paper-white** — no black pages, no half-toned text, no surprise ink bill.

<div align="center">
<img src="./screenshots/light-preview.png" alt="Keli365 Paper — light mode, full page" width="49%">
<img src="./screenshots/dark-preview.png" alt="Keli365 Paper — dark mode, full page" width="49%">
</div>

### Full typography, table and math polish

- Consolas for Latin, Microsoft YaHei / PingFang SC for CJK, `1.9` body line height
- Orange underline accent under every `H2`
- Warm table header with cream zebra striping, alignment preserved
- `mark`, `kbd`, `del`, footnotes, `<details>`, front-matter and TOC cards
- MathJax/MathJax 4 SVG safe: never re-fonted, never clipped, never wrapped mid-formula

### Plugin-friendly

Works with [`code-block-numbers`](https://github.com/zamsyt/obsidian-code-block-numbers) (gutter and line numbers, including the `ctrl-scroll-zoom` double-zoom correction) and hides the redundant inline note title so your `H1` is the only title.

## Installation

### Obsidian — community store

1. Open **Settings → Appearance → Themes → Manage**.
2. Search for **Keli365 Paper** and click **Install and use**.

### Obsidian — manual

1. Download [`theme.css`](./theme.css) and [`manifest.json`](./manifest.json).
2. Create the folder `<your-vault>/.obsidian/themes/Keli365 Paper/`.
3. Drop both files into it.
4. **Settings → Appearance → Themes** → select **Keli365 Paper**.

> Obsidian needs a reload (`Ctrl+R`) if the theme folder was created while the app was running.

### Typora

1. Download [`typora/keli365-paper.css`](./typora/keli365-paper.css).
2. Open **Preferences → Appearance → Open Theme Folder**.
3. Copy `keli365-paper.css` into that folder.
4. Restart Typora and pick **Keli365 Paper** from the **Themes** menu.

For PDF export, use **File → Export → PDF** with the default margins. The theme handles the rest, including the Windows 16 mm margin calculation.

## Callout syntax

All five families work in **Obsidian** (`> [!TYPE]`) and **Typora 1.8+** (enable *GitHub Style Alert* in Preferences → Markdown).

| Family | Syntax | Colour | Use for |
| --- | --- | --- | --- |
| Note | `> [!NOTE] Title` | Sky blue | Context, references, background facts |
| Tip | `> [!TIP] Title` | Emerald | Shortcuts, better ways, small wins |
| Important | `> [!IMPORTANT] Title` | Violet | The sentence readers must not skip |
| Warning | `> [!WARNING] Title` | Amber | Pitfalls that cost time |
| Caution | `> [!CAUTION] Title` | Rose | Irreversible or destructive actions |

```markdown
> [!TIP] Faster rename
> Select a note and press `F2` instead of right-clicking.
```

Aliases are mapped too *(Obsidian only)*: `info`, `todo`, `abstract`, `summary`, `tldr` → Note · `hint`, `success`, `check`, `done` → Tip · `attention` → Warning · `danger`, `error`, `failure`, `fail`, `missing` → Caution.

### Optional: Alt+1…5 hotkeys

[`extras/keli365-paper-callouts`](./extras/keli365-paper-callouts) is a tiny companion plugin that inserts a callout and **pre-selects the default title**, so you press `Alt+2` and start typing.

1. Copy the folder into `<your-vault>/.obsidian/plugins/`.
2. Enable **Keli365 Paper Callouts** in **Settings → Community plugins**.

| Shortcut | Inserts |
| --- | --- |
| `Alt+1` | `> [!NOTE] Note` |
| `Alt+2` | `> [!TIP] Tip` |
| `Alt+3` | `> [!IMPORTANT] Important` |
| `Alt+4` | `> [!WARNING] Warning` |
| `Alt+5` | `> [!CAUTION] Caution` |

Shortcuts are registered as defaults — rebind them any time in **Settings → Hotkeys**.

## Customising

### Style Settings plugin *(Obsidian)*

Install the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) community plugin to tune column width, line height, inline title visibility, H2 underline, theme colors and callout pills from the UI — no CSS editing required.

### CSS variables *(Obsidian &amp; Typora)*

Every colour is a CSS custom property prefixed `--kp-`, defined once in `:root` and once per dark mode. Change one line and the whole theme follows:

```css
:root {
  --kp-accent: #e0623a;   /* H2 underline, checkboxes */
  --kp-link:   #b94827;   /* links and buttons */
  --kp-note-tab: #2563eb; /* Note callout pill */
}
```

Useful knobs: `--kp-font-body`, `--kp-mono`, `--kp-tbl-head`, `--kp-code-bg`, `--kp-img-max`, and `--file-line-width` (Obsidian column width). In Typora, add class `.kp-keep-together` to a short blockquote/alert if you want to prevent it from breaking across PDF pages.

## Compatibility

| | Minimum | Notes |
| --- | --- | --- |
| Obsidian | 1.5.0 | Live Preview + Reading view + PDF export + Style Settings |
| Typora | 1.8+ | Core typography works on 1.0+; GitHub Alerts require 1.8+. Tested on Windows; macOS/Linux use the same CSS |
| Browsers (HTML export) | Any modern browser | Chromium, Firefox, Safari |

## Repository layout

```
theme.css                              Obsidian theme
manifest.json                          Obsidian theme manifest
typora/keli365-paper.css               Typora theme
extras/keli365-paper-callouts/         Optional hotkey plugin
screenshot.png                         Store card (light + dark split)
screenshots/                           Full-page previews and Typora WYSIWYG sheet
community/SUBMIT_GUIDE.md              How this was submitted
CHANGELOG.md                           Release notes
```

## License

[MIT](./LICENSE) © 2026 Keli365

Fonts are not bundled: the theme asks for Consolas, Microsoft YaHei and PingFang SC, all of which ship with Windows or macOS. If a font is missing, the browser falls back gracefully.
