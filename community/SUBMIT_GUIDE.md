# Submitting Keli365 Paper

Everything below is copy-paste ready. Run the commands from the repository root.

> **Verified against the live upstreams on 2026-12-07.**
> - Obsidian's theme directory moved from PRs to **community.obsidian.md**; the `community-css-themes.json` PR path still exists and is documented in §2B as the fallback.
> - Typora still accepts themes through a **pull request to `typora/theme.typora.io`** (`gh-pages` branch) adding one post to `_posts/` and one thumbnail to `thumbnails/`.

---

## 1. Create the repository and the 1.0.0 release

### 1.1 Create and push

Set a repository-local GitHub noreply email before your first commit so your personal email is not written into public Git metadata:

```bash
git init -b main
git config user.name "Keli365"
git config user.email "Keli365@users.noreply.github.com"
git add .
git commit -m "feat: Keli365 Paper 1.0.0 — print-ready CSS theme for Obsidian & Typora"

gh repo create Keli365/keli365-paper-css --public \
  --description "Print-ready, WYSIWYG CSS theme for Obsidian & Typora — vibrant callouts, flat code, paper-white PDF export" \
  --homepage "https://keli365.com" \
  --source . --remote origin --push
```

Add topics so the repo is discoverable:

```bash
gh repo edit Keli365/keli365-paper-css \
  --add-topic obsidian --add-topic obsidian-theme --add-topic typora \
  --add-topic typora-theme --add-topic css-theme --add-topic markdown \
  --add-topic pdf-export --add-topic dark-mode
```

### 1.2 Build the Typora release zip

The release zip is built directly from tracked files (`typora/keli365-paper.css`, `typora/README.md`, `LICENSE`), so any clean checkout reproduces the exact archive:

```bash
mkdir -p release
( cd typora && zip -j ../release/keli365-paper-typora-1.0.0.zip keli365-paper.css README.md )
zip -j release/keli365-paper-typora-1.0.0.zip LICENSE
```

`release/` and `*.zip` are already in `.gitignore` — the archive is only ever a Release asset, never a committed file.

### 1.3 Tag and publish the release

```bash
git tag -a 1.0.0 -m "Keli365 Paper 1.0.0"
git push origin 1.0.0

gh release create 1.0.0 \
  --title "Keli365 Paper 1.0.0" \
  --notes-file CHANGELOG.md \
  ./manifest.json \
  ./theme.css \
  ./release/keli365-paper-typora-1.0.0.zip
```

**Critical for Obsidian:** the release tag must **exactly** match `manifest.json` → `version` (`1.0.0`, without a leading `v`). Obsidian downloads `manifest.json` and `theme.css` from the release whose tag matches, so both must be attached. `manifest.json` and `theme.css` must also be committed at the HEAD of the default branch.

---

## 2A. Obsidian Community directory — current official path

Obsidian now reviews themes through the community site rather than a pull request.

1. Go to <https://community.obsidian.md> and sign in with your Obsidian account.
2. Link your GitHub account to your profile — this proves you own `Keli365/keli365-paper-css`.
3. Choose **Add a theme**, fill in the repository URL (`https://github.com/Keli365/keli365-paper-css`), owner (`Keli365`), screenshot path (`screenshot.png`), and supported modes (`light` and `dark`), then submit.

### Checklist the reviewer will look for

| Requirement | Status in this repo |
| --- | --- |
| `manifest.json` in repo root, valid semver | ✅ `1.0.0` |
| `theme.css` in repo root | ✅ |
| `README.md` describing the theme | ✅ English + 简体中文 |
| `LICENSE` file | ✅ MIT |
| Screenshot in repo root (512 × 288 recommended) | ✅ `screenshot.png` (3200 × 1800, 16:9, scales cleanly) |
| GitHub release whose tag matches `version`, with `manifest.json` + `theme.css` attached | §1.3 |
| Works on both light and dark | ✅ |
| No `@import` of remote CSS, no tracking, no `url()` to third-party hosts | ✅ fonts are referenced by family name only |

### Listing copy (paste into the description field)

> **Keli365 Paper** — a print-ready, WYSIWYG CSS theme for Obsidian and Typora. One paper-white palette, five vibrant callout families, flat monospace code blocks, and a dark mode that always prints on white paper. The same stylesheet exists for Typora, so notes read identically in both apps.

---

## 2B. `community-css-themes.json` PR — fallback path

If you are asked to submit through the releases repository instead, add this entry.

**Entry** (append to the array in `community-css-themes.json`; keep the file's existing 2-space indentation and trailing-comma style):

```json
  {
    "name": "Keli365 Paper",
    "author": "Keli365",
    "repo": "Keli365/keli365-paper-css",
    "screenshot": "screenshot.png",
    "modes": ["dark", "light"]
  }
```

**Commands:**

```bash
gh repo fork obsidianmd/obsidian-releases --clone=false
gh repo clone <your-gh-username>/obsidian-releases
cd obsidian-releases

# append the entry above inside the top-level JSON array, then:
node -e "JSON.parse(require('fs').readFileSync('community-css-themes.json','utf8'));console.log('JSON OK')"

git checkout -b add-keli365-paper
git add community-css-themes.json
git commit -m "Add Keli365 Paper theme"
git push -u origin add-keli365-paper
gh pr create --repo obsidianmd/obsidian-releases --base master \
  --title "Add Keli365 Paper theme" \
  --body-file ../keli365-paper-css/community/pr-body-obsidian.md
```

**PR title:**

```
Add Keli365 Paper theme
```

**PR body:**

```markdown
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
```

---

## 3. Typora theme directory — pull request

Typora's site is a Jekyll blog. A theme is **one post plus one thumbnail**.

### 3.1 Prepare the thumbnail

Typora's README asks for **250 × 200**. Crop from `screenshot.png` (or use `screenshots/typora-thumbnail.png`, already 250 × 200):

```
thumbnails/keli365-paper.png      # 250 × 200 px
```

### 3.2 Fork and branch

```bash
gh repo fork typora/theme.typora.io --clone=true
cd theme.typora.io
git checkout gh-pages
git checkout -b add-keli365-paper
```

### 3.3 Add the post

Create `_posts/2026-12-07-keli365-paper.md` (Typora 1.x theme gallery):

````markdown
---
layout: theme
title: "Keli365 Paper"
category: theme
author: "Keli365"
author_url: "https://keli365.com"
thumbnail: "keli365-paper.png"
preview: "keli365-paper.png"
homepage: "https://github.com/Keli365/keli365-paper-css"
download: "https://github.com/Keli365/keli365-paper-css/releases/download/1.0.0/keli365-paper-typora-1.0.0.zip"
description: "A print-ready, WYSIWYG theme for Typora (and Obsidian). A4-width writing card, five vibrant GitHub Alert families, flat code blocks, and night mode that always prints on white paper."
tags: [light, dark, print, pdf, cjk, clean]
built-in: false
---

# Keli365 Paper for Typora

A print-ready theme whose screen and A4 PDF output are the same document. The writing
surface is pinned to 210 mm with 16 mm side margins, so text wraps at the same word on
screen and on paper — no reflow, no orphaned headings, no clipped code.

## Features

- **WYSIWYG A4 export** — 210 mm writing card, 16 mm margins, automatic handling of
  Typora's preset / custom / default margin modes on Windows
- **Five vibrant callout families** — Note, Tip, Important, Warning and Caution as
  GitHub Alerts (Typora 1.8+), each with a tinted card and a solid colour pill
- **Clean blockquotes** — a plain `>` stays a pure tinted card with no invented label
- **Flat code blocks** — one surface, classic CodeMirror colours, CSS-counter line
  numbers, no stripes or gradients
- **Paper-white print fallback** — all night-mode tokens live inside `@media screen`,
  so exporting a PDF at night still produces white pages
- **CJK-friendly typography** — Consolas for Latin, Microsoft YaHei / PingFang SC for
  Chinese, 16.5 px at 1.9 line height

## Installation

1. Download and unzip `keli365-paper-typora-1.0.0.zip`.
2. Open **Preferences → Appearance → Open Theme Folder**.
3. Copy `keli365-paper.css` into that folder.
4. Restart Typora and choose **Keli365 Paper** from the **Themes** menu.

## Obsidian

The same design is also available as an Obsidian theme — see the
[repository](https://github.com/Keli365/keli365-paper-css).

## Customization

Every colour is a `--kp-` custom property defined in `:root`:

```css
:root {
  --kp-accent: #e0623a;
  --kp-link:   #b94827;
}
```
````

Copy the thumbnail in (from a sibling checkout of `keli365-paper-css`):

```bash
cp ../keli365-paper-css/screenshots/typora-thumbnail.png thumbnails/keli365-paper.png
```

### 3.4 Open the PR

```bash
git add _posts/2026-12-07-keli365-paper.md thumbnails/keli365-paper.png
git commit -m "Add Keli365 Paper theme"
git push -u origin add-keli365-paper
gh pr create --repo typora/theme.typora.io --base gh-pages \
  --title "Add Keli365 Paper theme" \
  --body "Adds **Keli365 Paper**, a print-ready theme with a WYSIWYG A4 writing card, five vibrant GitHub Alert callout families, flat code blocks and a paper-white print fallback. MIT licensed; source at https://github.com/Keli365/keli365-paper-css."
```

**PR title:**

```
Add Keli365 Paper theme
```

**PR body:**

```markdown
Adds **Keli365 Paper**, a print-ready theme for Typora.

- Writing card pinned to 210 mm with 16 mm side margins, so screen and A4 PDF share one column width.
- Five vibrant GitHub Alert families (Note / Tip / Important / Warning / Caution) as tinted cards with solid colour pills; plain blockquotes stay unlabelled.
- Flat code blocks with CSS-counter line numbers, classic CodeMirror colours.
- Night mode tokens scoped to `@media screen` — exporting a PDF at night still produces white pages.
- CJK-friendly type stack: Consolas for Latin, Microsoft YaHei / PingFang SC for Chinese.
- MIT licensed. Source: https://github.com/Keli365/keli365-paper-css
- Download: https://github.com/Keli365/keli365-paper-css/releases/download/1.0.0/keli365-paper-typora-1.0.0.zip

Files added:
- `_posts/2026-12-07-keli365-paper.md`
- `thumbnails/keli365-paper.png` (250 × 200)
```

---

## 4. After acceptance

Announce in the Obsidian forum (`Share & showcase`) and on Discord `#updates` (needs the `developer` role). For Typora, no further step — the post is live when the PR merges.

## 5. Verification before submitting

```bash
# 1. verify repository commit identity (noreply email)
git log -1 --format='%an <%ae>'

# 2. manifest is valid and its version matches the release tag
node -e "const m=require('./manifest.json');console.log(m.name, m.version, m.minAppVersion)"
git tag --list '1.0.0'

# 3. release assets
gh release view 1.0.0 --json assets --jq '.assets[].name'
```

Expected: `Keli365 Paper 1.0.0 1.15.0`, tag `1.0.0`, and assets `manifest.json`, `theme.css`, `keli365-paper-typora-1.0.0.zip`.
