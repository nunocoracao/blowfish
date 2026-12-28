---
title: "Blowfish 3.16：页面更快、全新布局，以及帮你快速上手的文档"
description: "Blowfish 3.16 提供响应式 WebP 图片，整理了所有布局，新增编辑风格首页、杂志式列表、旁注和链接卡片，重做了图库和轮播，并带来五分钟快速开始指南。"
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.16 发布了，这是自第 3 版以来最大的一次更新。含有大图片的页面加载速度大幅提升，所有布局都经过整理，新增了多种布局和短代码，文档也从一份五分钟指南开始。没有移除任何选项或模板。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
GitHub 上的发行说明
{{< /button >}}

## 更快的页面

拖慢 Blowfish 的主要原因是图片。现在，头图、卡片、背景、头像和文章中的图片都会转换为 WebP，并提供多种尺寸，手机不再需要下载为桌面屏幕准备的图片。页面还会为图片预留空间，加载时文字不会跳动。

你无需更改任何设置：Hugo 会在构建网站时生成这些图片。以下是 Lighthouse 的移动端性能评分，以及最大元素显示出来所需的时间（LCP）：

| 页面 | 评分 | LCP | 下载量 |
| --- | --- | --- | --- |
| 文档首页 | 75 → 98 | 12.9 s → 2.3 s | 2.2 MB → 190 KB |
| 文档“入门指南” | 75 → 98 | 9.8 s → 2.3 s | 1.6 MB → 167 KB |
| 小型博客首页 | 100 → 100 | 1.7 s → 1.7 s | 1.4 MB → 472 KB |
| 小型博客文章 | 99 → 100 | 1.8 s → 1.4 s | 115 KB → 71 KB |

文档网站使用了较大的 PNG 图片，因此提升最明显。小型博客原本就很快，现在首页的下载量只有原来的三分之一。

每个数值都是在同一台电脑上运行三次 Lighthouse 13.2 的中位数，两个版本都屏蔽了统计分析和 Firebase。小型博客有六篇文章，照片最高 2400 万像素。你的实际评分取决于你的图片、托管服务以及添加的第三方脚本。

由于 Hugo 需要生成更多图片，首次构建会更久。如需保留原始格式，请在 `params.toml` 中设置 `enableWebP = false`。

## 整理所有布局

多年来，首页、列表和文章的宽度、间距和图片比例逐渐变得不一致。现在它们遵循同一套规则。你的网站风格不变，但边缘对齐，卡片比例一致，没有目录的文章会居中显示。

你还可以用 `article.contentWidth` 设置正文宽度，并选择缩略图和头图的裁剪方式。具体方法请参阅[缩略图指南]({{< ref "docs/thumbnails" >}})。

## 值得一试的新布局

- **编辑风格首页：** 顶部是你的标志、大标题和简短描述，下方紧接着文章。设置 `homepage.layout = "editorial"`。
- **杂志式列表：** 一篇大幅头条文章，后面是卡片网格。可为首页、列表或分类项设置 `magazineView = true`。
- **嵌套版块：** `list.includeSubsections = true` 会列出一个版块下所有文件夹中的文章，最新的排在最前。
- **更丰富的标签页：** `taxonomy.showArticles = true` 会显示每个标签的最新文章。
- **卡片上的描述：** `list.showDescription = true` 会显示文章的描述，而不是摘要。

详情请参阅[首页布局文档]({{< ref "docs/homepage-layout" >}})。

## 重做的图库和轮播

轮播现在会跟随手指滑动，支持方向键操作，并会在读者自行操作或偏好减少动态效果时停止自动播放。图库只需一行代码，就能显示整个文件夹的图片和说明文字：

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

你已有的图库和轮播仍可正常使用。请参阅[图片与视频短代码]({{< ref "docs/shortcodes-media" >}})。

## 旁注和链接卡片

新的 `sidenote` 短代码会把注释放在文中的小按钮{{< sidenote >}}就像这样，无需 JavaScript。{{< /sidenote >}}后面。打印页面时，注释会显示在括号中。

`linkCard` 以预览卡片的形式展示另一个页面。标题、描述和图片在构建网站时获取，因此你的读者不会从对方网站加载任何内容：

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## 用普通 Markdown 绘制图表

`mermaid` 代码块现在会显示为图表，与 GitHub 上的效果一样。`mermaid` 短代码仍然可用。

## 适合大型网站的搜索

默认搜索仍是 Fuse.js。如果你的网站很大，现在可以在同一个搜索框中使用 Hugo 自带的搜索：它会分成小块加载索引，而不是一次全部加载。该功能需要 Hugo 0.173 或更高版本，在 Hugo 中仍属实验性功能。启用方法请参阅[配置文档]({{< ref "docs/configuration#主题参数" >}})。

## 等待读者同意的统计分析

设置 `requireConsent = true` 后，Blowfish 会在读者同意之前暂不加载统计分析和 Firebase。主题不附带横幅：请按照 [partials 文档]({{< ref "docs/partials#征求同意" >}})连接你喜欢的横幅。

## 帮你快速上手的文档

- [快速开始]({{< ref "docs/quick-start" >}})带你在五分钟内从零写出第一篇文章。
- [配方（英文）]({{< ref path="docs/recipes" lang="en" >}})是可以直接复制的完整配置：博客、文档、作品集、照片页面等。
- [更换主题指南（英文）]({{< ref path="docs/switching-themes" lang="en" >}})帮助你从 PaperMod、Congo 或 Stack 迁移过来。
- 原本很长的短代码页面现在分为五页，旧链接仍然有效。
- [用户页面]({{< ref "users" >}})现在可以按网站类型筛选，添加你的网站只需填写一个简短的表单，无需提交 pull request。

## 小修复

- 多种颜色的对比度有所提高，屏幕阅读器现在会读出图标、浏览量和点赞的含义。
- 菜单和固定页眉不再透出后面的页面。
- 未设置数量上限时，相关文章显示三篇。
- 没有日期的文章不再显示“公元 1 年 1 月 1 日”。
- 含有 `feature.*` 图片的页面会在链接预览中使用该图片。

## 升级后请检查

- 以前显示为代码的 `mermaid` 代码块现在会显示为图表。
- 如果你用自定义 CSS 调整过宽度、间距或图片尺寸，请查看首页、一个列表页和一篇文章。

Blowfish 现在需要 Hugo 0.169.0 或更高版本，并且不再对比主题更新的 Hugo 版本发出警告。

## 如何升级

如果你以 Hugo 模块的方式安装了 Blowfish：

```shell
hugo mod get -u
```

如果你以 Git 子模块的方式安装：

```shell
git submodule update --remote --merge
```

从 Blowfish 2 升级？请先按照[升级指南]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})操作。

## 致谢

这些功能中有许多源自你们的想法。感谢 [chris-gillatt](https://github.com/chris-gillatt)（编辑风格首页和卡片描述）、[stilicho2011](https://github.com/stilicho2011)（嵌套版块）、[ferstar](https://github.com/ferstar)（Mermaid 代码块）、[hyamanieu](https://github.com/hyamanieu)（旁注）、[juanbretti](https://github.com/juanbretti)（链接卡片）和 [GabrielClmcn](https://github.com/GabrielClmcn)（征求同意），也感谢所有报告问题的朋友。
