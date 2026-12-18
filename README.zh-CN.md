<div align="center">

# Keli365 Paper

**面向 Obsidian 与 Typora 的「所见即所得」打印级 CSS 主题**

同一套纸白配色，同一套页边距，同一套卡片语言——导出 PDF 后依然原样呈现。
排版优先，颜色只用来承载含义。

[![Obsidian](https://img.shields.io/badge/Obsidian-1.5%2B-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)
[![Typora](https://img.shields.io/badge/Typora-1.8%2B-2563EB?logo=typora&logoColor=white)](https://typora.io)
[![License](https://img.shields.io/badge/License-MIT-E0623A)](./LICENSE)
[![Made with CSS](https://img.shields.io/badge/Made%20with-CSS-1572B6?logo=css3&logoColor=white)](./theme.css)

**[English](./README.md)** · **简体中文** · **[繁體中文](./README.zh-TW.md)** · [核心特性](#核心特性) · [安装](#安装) · [Callout 语法](#callout-语法) · [更新日志](./CHANGELOG.md)

<img src="./screenshot.png" alt="Keli365 Paper 日间与夜间双态" width="100%">

</div>

---

## 这是什么

`Keli365 Paper` 是**纯 CSS 主题**，不是插件，也不是应用。它提供两份由同一套设计变量生成的样式表：

| 文件 | 适用 | 作用范围 |
| --- | --- | --- |
| [`theme.css`](./theme.css) | **Obsidian** | 阅读视图、实时预览、导出 PDF |
| [`typora/keli365-paper.css`](./typora/keli365-paper.css) | **Typora** | 编辑器、源码模式、导出 HTML / PDF |

两份样式表共用一套色板，所以同一篇笔记在 Typora 里写、在 Obsidian 里读，观感完全一致。

## 核心特性

### 所见即所得的 A4 PDF 导出

Typora 的写作纸面锁定为 **210 mm**——正是 A4 的物理宽度，左右各留 16 mm。屏幕与打印共用同一条栏宽，于是同一段文字在屏幕和 PDF 里**在同一个词处换行**：没有重排、没有孤行标题、没有截断的代码。

<div align="center">
<img src="./screenshots/typora-pdf-wysiwyg.png" alt="Typora 屏幕阅读与 A4 PDF 打印并排对比" width="100%">
</div>

### 五类明艳 Callout，普通引用保持纯净

**备注 / 方法 / 重点 / 注意 / 警告** 五个家族各有自己的浅色卡片、细描边和实心彩色胶囊标题。而普通的 `>` 引用只是一块干净的浅色圆角卡片，不添加任何杜撰的标签——于是「Callout 长得更醒目」这件事本身才携带信息。

### 纯平代码块

单一平面底色、经典 CodeMirror 语法配色、`1.75` 行高、`14px 18px` 内边距。没有隔行条纹，没有渐变，打印出来不会糊成一片。Obsidian 阅读视图里的代码块**整体展开而不是出现滚动条**，长代码打印时允许跨页续排。

### 日间 / 夜间双态，打印自动回落白纸

夜间不是黑洞式的纯黑，而是暖调炭灰。所有夜间变量都收在 `@media screen` 内，因此**在夜间模式直接导出 PDF 会静默回落到纸白浅色**——不会出现黑底页面、不会半调发灰、不会浪费墨。

<div align="center">
<img src="./screenshots/light-preview.png" alt="Keli365 Paper 日间模式整页" width="49%">
<img src="./screenshots/dark-preview.png" alt="Keli365 Paper 夜间模式整页" width="49%">
</div>

### 完整排版、表格与公式打磨

- 西文 Consolas，中文微软雅黑 / 苹方，正文行距 `1.9`
- 每个 `H2` 下方一条橙色短划
- 浅暖表头 + 奶油色斑马纹，保留左 / 中 / 右对齐
- `mark`、`kbd`、`del`、脚注、`<details>`、Front Matter 与 TOC 卡片
- 公式对 MathJax / MathJax 4 SVG 友好：不替换字体、不裁切、不在公式中间断行

### 插件兼容

适配 [`code-block-numbers`](https://github.com/zamsyt/obsidian-code-block-numbers)（行号槽与行号，并修正 `ctrl-scroll-zoom` 的二次缩放偏移）；同时隐藏正文顶部重复的内联文件名，让 `H1` 成为唯一标题。

## 安装

### Obsidian —— 社区主题商店

1. 打开 **设置 → 外观 → 主题 → 管理**。
2. 搜索 **Keli365 Paper**，点击 **安装并使用**。

### Obsidian —— 手动安装

1. 下载 [`theme.css`](./theme.css) 与 [`manifest.json`](./manifest.json)。
2. 新建目录 `<你的库>/.obsidian/themes/Keli365 Paper/`。
3. 把两个文件放进去。
4. **设置 → 外观 → 主题** → 选择 **Keli365 Paper**。

> 如果主题目录是在 Obsidian 运行期间新建的，需要 `Ctrl+R` 重载一次。

### Typora

1. 下载 [`typora/keli365-paper.css`](./typora/keli365-paper.css)。
2. 打开 **偏好设置 → 外观 → 打开主题文件夹**。
3. 把 `keli365-paper.css` 复制进去。
4. 重启 Typora，在 **主题** 菜单中选择 **Keli365 Paper**。

导出 PDF 时使用 **文件 → 导出 → PDF** 的默认边距即可，主题内部已处理 Windows 下 16 mm 边距的换算。

## Callout 语法

五个家族在 **Obsidian**（`> [!TYPE]`）与 **Typora 1.8+**（需在偏好设置 → Markdown 中启用 GitHub Style Alert）中通用。

| 家族 | 语法 | 颜色 | 适用场景 |
| --- | --- | --- | --- |
| 备注 Note | `> [!NOTE] 标题` | 晴空蓝 | 背景、参考、补充事实 |
| 方法 Tip | `> [!TIP] 标题` | 翡翠绿 | 技巧、更优解、小确幸 |
| 重点 Important | `> [!IMPORTANT] 标题` | 紫罗兰 | 读者绝不能跳过的一句 |
| 注意 Warning | `> [!WARNING] 标题` | 活力橙 | 会浪费时间而非数据的坑 |
| 警告 Caution | `> [!CAUTION] 标题` | 玫红 | 不可逆、破坏性操作 |

```markdown
> [!TIP] 更快的重命名
> 选中笔记按 `F2`，比右键菜单快。
```

别名同样生效*（仅 Obsidian）*：`info`、`todo`、`abstract`、`summary`、`tldr` → 备注；`hint`、`success`、`check`、`done` → 方法；`attention` → 注意；`danger`、`error`、`failure`、`fail`、`missing` → 警告。

### 可选：Alt+1~5 快捷键

[`extras/keli365-paper-callouts`](./extras/keli365-paper-callouts) 是一个极小的配套插件，插入卡片后会**自动选中默认标题**，按下 `Alt+2` 直接打字即可替换。

1. 把文件夹复制到 `<你的库>/.obsidian/plugins/`。
2. 在 **设置 → 第三方插件** 中启用 **Keli365 Paper Callouts**。

| 快捷键 | 插入 |
| --- | --- |
| `Alt+1` | `> [!NOTE] 备注` |
| `Alt+2` | `> [!TIP] 方法` |
| `Alt+3` | `> [!IMPORTANT] 重点` |
| `Alt+4` | `> [!WARNING] 注意` |
| `Alt+5` | `> [!CAUTION] 警告` |

快捷键以默认值注册，随时可在 **设置 → 快捷键** 中改绑。

## 自定义

### Style Settings 可视化配置*（Obsidian）*

安装社区插件 [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) 后，可直接在设置界面调节版心宽度、正文行距、是否显示内联文件名标题、H2 橙色短划、主题强调色及五类 Callout 胶囊配色，无需手写 CSS。

### CSS 变量覆盖*（Obsidian &amp; Typora）*

所有颜色都是 `--kp-` 前缀的 CSS 自定义属性，在 `:root` 中定义一次、在各夜间模式下各覆盖一次。改一行即可全局生效：

```css
:root {
  --kp-accent: #e0623a;   /* H2 短划、复选框 */
  --kp-link:   #b94827;   /* 链接与按钮 */
  --kp-note-tab: #2563eb; /* 备注卡片胶囊 */
}
```

常用可调项：`--kp-font-body`、`--kp-mono`、`--kp-tbl-head`、`--kp-code-bg`、`--kp-img-max`，以及 Obsidian 的栏宽 `--file-line-width`。在 Typora 中可为短卡片添加 `.kp-keep-together` 类以阻止其跨页断行。

## 兼容性

| | 最低版本 | 说明 |
| --- | --- | --- |
| Obsidian | 1.5.0 | 实时预览 + 阅读视图 + 导出 PDF + Style Settings |
| Typora | 1.8+ | 基础排版支持 1.0+，五类 GitHub Alerts 需 1.8+；在 Windows 上验证，macOS / Linux 使用同一份 CSS |
| 浏览器（HTML 导出） | 任意现代浏览器 | Chromium、Firefox、Safari |

## 仓库结构

```
theme.css                              Obsidian 主题
manifest.json                          Obsidian 主题清单
typora/keli365-paper.css               Typora 主题
extras/keli365-paper-callouts/         可选快捷键插件
screenshot.png                         商店卡片（日间 + 夜间拼图）
screenshots/                           整页预览与 Typora 所见即所得对比
community/SUBMIT_GUIDE.md              本主题的提交方法
CHANGELOG.md                           更新日志
```

## 许可

[MIT](./LICENSE) © 2026 Keli365

主题不内嵌字体：只声明 Consolas、微软雅黑、苹方，三者随 Windows / macOS 自带。缺字时浏览器会自然回退。
