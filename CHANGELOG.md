# Changelog

All notable changes to **Keli365 Paper** are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — 2026-12-07

First public release. One design token set, two stylesheets — Obsidian and Typora — so a note reads the same in both apps and prints the same on paper.

### Added

- **Obsidian theme** (`theme.css`)
  - Light and dark palettes driven by a single `:root` token set; all dark tokens scoped to `@media screen` so printing always falls back to paper-white.
  - Reading view, Live Preview and PDF export share one card language.
  - Five callout families (Note / Tip / Important / Warning / Caution) with tinted cards, hairline borders and solid colour pills; plain `>` blockquotes stay clean and unlabelled.
  - Flat monospace code blocks with classic CodeMirror syntax colours; code expands to full height in reading view instead of scrolling.
  - Orange `H2` underline accent, warm table header with cream zebra striping.
  - Long-tail styling for `mark`, `kbd`, `del`, `<details>`, footnotes, front matter and the properties panel.
  - `code-block-numbers` support, including the `ctrl-scroll-zoom` double-zoom correction.
  - Print rules: headers repeat across pages, rows never split, long code wraps instead of clipping, headings never land at the foot of a page.

- **Typora theme** (`typora/keli365-paper.css`)
  - Writing surface pinned to 210 mm (A4 width) with 16 mm side margins, so screen and print share one column width.
  - Screen / HTML export / PDF share one palette; night mode prints on white paper.
  - Automatic margin handling for all three Typora margin modes on Windows (preset, custom, default).
  - CSS-counter line numbers for code fences, with native line numbers taking precedence when enabled.
  - GitHub Alerts rendered as the same card + pill language as Obsidian callouts.

- **Companion plugin** (`extras/keli365-paper-callouts`)
  - `Alt+1` … `Alt+5` insert the five callouts and pre-select the default title for immediate renaming.

- **Repository**
  - `manifest.json`, MIT `LICENSE`, English and Simplified Chinese READMEs, preview screenshots, and a community submission guide.

### Notes

- No fonts are bundled. The theme requests Consolas, Microsoft YaHei and PingFang SC, all of which ship with Windows or macOS.
- Every custom property is prefixed `--kp-` so the theme can be layered on top of another one without collisions.

[1.0.0]: https://github.com/Keli365/keli365-paper-css/releases/tag/1.0.0
