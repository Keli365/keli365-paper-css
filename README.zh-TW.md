<div align="center">

# Keli365 Paper

**面向 Obsidian 與 Typora 的「所見即所得」列印級 CSS 主題**

同一套紙白配色，同一套頁邊距，同一套卡片語言——匯出 PDF 後依然原樣呈現。
排版優先，顏色只用來承載含義。

[![Obsidian](https://img.shields.io/badge/Obsidian-1.5%2B-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)
[![Typora](https://img.shields.io/badge/Typora-1.8%2B-2563EB?logo=typora&logoColor=white)](https://typora.io)
[![License](https://img.shields.io/badge/License-MIT-E0623A)](./LICENSE)
[![Made with CSS](https://img.shields.io/badge/Made%20with-CSS-1572B6?logo=css3&logoColor=white)](./theme.css)

**[English](./README.md)** · **[简体中文](./README.zh-CN.md)** · **繁體中文** · [核心特色](#核心特色) · [安裝](#安裝) · [Callout 語法](#callout-語法) · [更新日誌](./CHANGELOG.md)

<img src="./screenshot.png" alt="Keli365 Paper 淺色與深色雙模式預覽" width="100%">

</div>

---

## 這是什麼

`Keli365 Paper` 是**純 CSS 主題**，不是外掛，也不是應用程式。它提供兩份由同一套設計變數生成的樣式表：

| 檔案 | 適用 | 作用範圍 |
| --- | --- | --- |
| [`theme.css`](./theme.css) | **Obsidian** | 閱讀檢視、即時預覽、匯出 PDF |
| [`typora/keli365-paper.css`](./typora/keli365-paper.css) | **Typora** | 編輯器、原始碼模式、匯出 HTML / PDF |

兩份樣式表共用同一套色票，因此同一篇筆記在 Typora 中撰寫、在 Obsidian 中閱讀，觀感完全一致。

## 核心特色

### 所見即所得的 A4 PDF 匯出

Typora 的書寫紙面鎖定為 **210 mm**——正是 A4 的實體寬度，左右各留 16 mm。螢幕與列印共用同一條欄寬，於是同一段文字在螢幕和 PDF 中**在同一個詞處換行**：不重排、不出現孤行標題、不截斷程式碼。

<div align="center">
<img src="./screenshots/typora-pdf-wysiwyg.png" alt="Typora 螢幕閱讀與 A4 PDF 列印並排對照" width="100%">
</div>

### 五類鮮明 Callout，一般引用保持純淨

**備註 / 方法 / 重點 / 注意 / 警告** 五個家族各有專屬的淺色卡片、細描邊與實心彩色膠囊標題。而普通的 `>` 引用只是一塊乾淨的淺色圓角卡片，不強加任何預設標籤——讓「Callout 更醒目」這件事本身就具備語意區分。

### 純平程式碼區塊

單一平面底色、經典 CodeMirror 語法配色、`1.75` 行距、`14px 18px` 內距。沒有斑馬條紋，也沒有漸層，列印出來清晰俐落。Obsidian 閱讀檢視中的程式碼區塊會**完整展開而不出現捲軸**，長程式碼列印時可自然跨頁續排。

### 淺色 / 深色雙模式，列印自動回落白紙

深色模式不是純黑背景，而是柔和的暖調炭灰。所有深色變數都收在 `@media screen` 內，因此**在深色模式直接匯出 PDF 會自動回落為紙白淺色**——不會出現黑底頁面，不發灰、不浪費墨水。

<div align="center">
<img src="./screenshots/light-preview.png" alt="Keli365 Paper 淺色模式整頁預覽" width="49%">
<img src="./screenshots/dark-preview.png" alt="Keli365 Paper 深色模式整頁預覽" width="49%">
</div>

### 完整排版、表格與數學公式打磨

- 西文 Consolas，中文微軟雅黑 / 蘋方（無該字體時自然回落系統中文字體），正文行距 `1.9`
- 每個 `H2` 下方配有一條橘色短底線
- 淺暖表頭 + 奶油色隔行底色，保留左 / 中 / 右對齊
- 精調 `mark`、`kbd`、`del`、註腳、`<details>`、Front Matter 與 TOC 卡片
- 數學公式對 MathJax / MathJax 4 SVG 友善：不替換公式字體、不裁切、不在公式中間斷行

### 外掛相容

相容 [`code-block-numbers`](https://github.com/zamsyt/obsidian-code-block-numbers)（行號槽與行號，並修正 `ctrl-scroll-zoom` 的二次縮放偏移）；預設隱藏正文頂部重複的內嵌檔名標題，讓 `H1` 成為唯一主標題（可透過 Style Settings 隨時切換顯示）。

## 安裝

### Obsidian —— 社群主題商店

1. 開啟 **設定 → 外觀 → 主題 → 管理**。
2. 搜尋 **Keli365 Paper**，點擊 **安裝並使用**。

### Obsidian —— 手動安裝

1. 下載 [`theme.css`](./theme.css) 與 [`manifest.json`](./manifest.json)。
2. 建立資料夾 `<你的保管庫>/.obsidian/themes/Keli365 Paper/`。
3. 將兩個檔案放入該資料夾。
4. 前往 **設定 → 外觀 → 主題**，選擇 **Keli365 Paper**。

> 如果主題資料夾是在 Obsidian 執行期間建立的，請按 `Ctrl+R` 重新載入一次。

### Typora

1. 下載 [`typora/keli365-paper.css`](./typora/keli365-paper.css)（或從 [Releases](https://github.com/Keli365/keli365-paper-css/releases) 下載安裝包）。
2. 開啟 **偏好設定 → 外觀 → 開啟主題資料夾**。
3. 將 `keli365-paper.css` 複製進去。
4. 重新啟動 Typora，在 **主題** 選單中選擇 **Keli365 Paper**。

匯出 PDF 時使用 **檔案 → 匯出 → PDF** 的預設頁邊距即可，主題內部已處理 Windows 下 16 mm 邊距換算。

## Callout 語法

五個家族在 **Obsidian**（`> [!TYPE]`）與 **Typora 1.8+**（需在偏好設定 → Markdown 中啟用 GitHub 風格提示塊）中通用。

| 家族 | 語法 | 顏色 | 適用情境 |
| --- | --- | --- | --- |
| 備註 Note | `> [!NOTE] 標題` | 晴空藍 | 背景、參考、補充資訊 |
| 方法 Tip | `> [!TIP] 標題` | 翡翠綠 | 技巧、更佳解法、實用捷徑 |
| 重點 Important | `> [!IMPORTANT] 標題` | 紫羅蘭 | 讀者絕不能漏看的核心結論 |
| 注意 Warning | `> [!WARNING] 標題` | 活力橘 | 容易踩坑或耗時的注意事項 |
| 警告 Caution | `> [!CAUTION] 標題` | 玫紅 | 不可逆、具破壞性的高風險操作 |

```markdown
> [!TIP] 更快的重新命名
> 選取筆記後按 `F2`，比右鍵選單更快。
```

別名同樣生效*（僅 Obsidian）*：`info`、`todo`、`abstract`、`summary`、`tldr` → 備註；`hint`、`success`、`check`、`done` → 方法；`attention` → 注意；`danger`、`error`、`failure`、`fail`、`missing` → 警告。

### 選用：Alt+1~5 快捷鍵外掛

[`extras/keli365-paper-callouts`](./extras/keli365-paper-callouts) 是一個極輕量的配套外掛，插入卡片後會**自動選取預設標題**，按下 `Alt+2` 直接打字即可替換。

1. 將資料夾複製到 `<你的保管庫>/.obsidian/plugins/`（或直接解壓 Release 中的 `keli365-paper-callouts-*.zip`）。
2. 在 **設定 → 社群外掛** 中啟用 **Keli365 Paper Callouts**。

| 快捷鍵 | 插入內容 |
| --- | --- |
| `Alt+1` | `> [!NOTE] 备注` |
| `Alt+2` | `> [!TIP] 方法` |
| `Alt+3` | `> [!IMPORTANT] 重点` |
| `Alt+4` | `> [!WARNING] 注意` |
| `Alt+5` | `> [!CAUTION] 警告` |

快捷鍵以預設值註冊，隨時可在 **設定 → 快捷鍵** 中重新綁定。

## 自訂樣式

### Style Settings 視覺化設定*（Obsidian）*

安裝社群外掛 [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) 後，可直接在介面調整欄寬、正文行距、是否顯示內嵌檔名標題、H2 橘色短底線、主題強調色與五類 Callout 膠囊配色，無需手寫 CSS。

### CSS 變數覆蓋*（Obsidian &amp; Typora）*

所有顏色皆為 `--kp-` 前綴的 CSS 自訂屬性，在 `:root` 中定義一次、在深色模式中覆寫一次。改一行即可全域生效：

```css
:root {
  --kp-accent: #e0623a;   /* H2 短底線、核取方塊 */
  --kp-link:   #b94827;   /* 連結與按鈕 */
  --kp-note-tab: #2563eb; /* Note 卡片膠囊 */
}
```

常用可調項目：`--kp-font-body`、`--kp-mono`、`--kp-tbl-head`、`--kp-code-bg`、`--kp-img-max`，以及 Obsidian 的欄寬 `--file-line-width`。在 Typora 中可為短卡片加上 `.kp-keep-together` 類別以防止跨頁斷行。

## 相容性

| | 最低版本 | 說明 |
| --- | --- | --- |
| Obsidian | 1.5.0 | 即時預覽 + 閱讀檢視 + 匯出 PDF + Style Settings |
| Typora | 1.8+ | 基礎排版支援 1.0+，五類 GitHub Alerts 需 1.8+；於 Windows 驗證，macOS / Linux 共用同一份 CSS |
| 瀏覽器（HTML 匯出） | 任意現代瀏覽器 | Chromium、Firefox、Safari |

## 專案結構

```
theme.css                              Obsidian 主題
manifest.json                          Obsidian 主題清單
typora/keli365-paper.css               Typora 主題
extras/keli365-paper-callouts/         選用快捷鍵外掛
screenshot.png                         商店封面（淺色 + 深色拼圖）
screenshots/                           整頁預覽與 Typora 所見即所得對照
community/SUBMIT_GUIDE.md              本主題的社群提交指南
CHANGELOG.md                           更新日誌
```

## 授權條款

[MIT](./LICENSE) © 2026 Keli365

本主題不內嵌字體：僅宣告 Consolas、微軟雅黑與蘋方，三者皆隨 Windows / macOS 內建。缺字時系統會自然回落至預設字體。
