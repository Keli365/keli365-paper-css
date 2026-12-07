### Theme

- **Name:** Keli365 Paper
- **Repository:** https://github.com/Keli365/keli365-paper-css
- **Author:** Keli365 (https://keli365.com)
- **Modes:** light and dark
- **License:** MIT

### What it is

A print-ready CSS theme for Obsidian, with a matching stylesheet for Typora. The design goal is that screen and A4 PDF output are identical: one paper-white palette, one column width, one card language.

- Five vibrant callout families (Note / Tip / Important / Warning / Caution) with tinted cards and solid colour pills; plain blockquotes stay unlabelled.
- Flat monospace code blocks that expand fully in reading view instead of scrolling.
- Dark mode tokens are scoped to `@media screen`, so exporting a PDF from dark mode always produces paper-white pages.
- Every custom property is prefixed `--kp-` to avoid collisions with other themes.

### Checklist

- [x] `manifest.json` at repo root, version `1.0.0`
- [x] `theme.css` at repo root
- [x] `README.md` and `LICENSE` (MIT)
- [x] `screenshot.png` at repo root
- [ ] Release `1.0.0` (matching `manifest.json` version) published with `manifest.json` and `theme.css` attached
- [x] No remote imports, no tracking, no external font or image URLs
