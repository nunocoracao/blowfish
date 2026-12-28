---
title: "从其他主题迁移"
weight: 25
draft: false
description: "PaperMod、Congo 和 Stack 的设置在 Blowfish 中的对应名称。"
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["安装", "文档"]
---

你的 Markdown 内容保持不变。需要更改的是配置、少数扉页参数，以及旧主题自带的简码。

1. 在单独的分支上操作，这样线上网站可以继续运行。
2. 将旧的 `layouts/` 和 `assets/` 文件夹移走。其中的文件会覆盖 Blowfish 的同名文件。
3. 安装 Blowfish，并从[快速开始]({{< ref "docs/quick-start" >}})中的精简配置入手。
4. 按照下文重命名设置和扉页参数。
5. 运行 `hugo server`。Hugo 会指出所有找不到的简码，以及所在的文件和行号。

## 图片

这三个主题设置文章主图的方式各不相同。Blowfish 会在文章所在的文件夹中查找名称以 `feature` 开头的图片，因此文章需要有自己的文件夹，例如 `posts/hello/index.md`。如果要使用其他位置的图片，请在扉页参数中设置 `featureimage`。

## 从 PaperMod 迁移

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | 文章旁边名为 `feature*` 的图片，或 `featureimage` |
| `cover.caption` | `featureimagecaption`，在 `heroStyle: "big"` 时显示 |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`、`ShowWordCount` | `showReadingTime`、`showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`、`editPost.appendFilePath` | `editURL`、`editAppendPath`，并启用 `showEdit` |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` 和 `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`，文字写在 `content/_index.md` 中 |
| `socialIcons` | `params.author` 下的 `links` |
| `content/search.md` | 不需要。启用 `enableSearch`，并在 `outputs.home` 中保留 `JSON` |
| `content/archives.md` | 不需要。设置 `list.groupByYear` |

在 PaperMod 中，这些设置大多位于 `params` 下，作用于整个网站。在 Blowfish 中，与文章相关的设置位于 `params.article` 下，并且可以在扉页参数中按页面修改。

## 从 Congo 迁移

Blowfish 源自 Congo，因此大多数设置的名称相同，`config/_default` 文件夹的结构也一样。

| Congo | Blowfish |
| --- | --- |
| 名为 `feature*`、`cover*` 或 `thumbnail*` 的图片 | 相同的名称仍然有效 |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` 或 `"hybrid"` | `header.layout = "basic"`。小屏幕会自动显示菜单按钮 |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | 语言配置文件中的 `logo` |
| `plausibleAnalytics` | 在 `layouts/partials/extend-head.html` 中添加脚本 |
| `profile` 简码 | 无。请使用 `profile` 主页布局 |

`alert`、`badge`、`button`、`chart`、`figure`、`gist`、`icon`、`katex`、`lead` 和 `mermaid` 简码在两个主题中都有。

## 从 Stack 迁移

| Stack | Blowfish |
| --- | --- |
| `image` | 文章旁边名为 `feature*` 的图片，或 `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | [`katex`]({{< ref "docs/shortcodes-code#katex" >}}) 简码，在页面任意位置放置一次 |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`，并将评论服务的代码写入 `layouts/partials/comments.html` |
| `widgets`（包含 `search`） | `enableSearch` |
| `widgets`（包含 `archives`） | `list.groupByYear` |
| `widgets`（包含 `categories` 或 `tag-cloud`） | 使用 `pageRef = "categories"` 或 `"tags"` 的菜单项 |
| `youtube` 简码 | Hugo 自带的 `youtube`，或 `youtubeLite` |
| `quote` 简码 | Markdown 引用 |

Blowfish 没有带小组件的侧边栏。

## 检查结果

- 网址由你的内容和 Hugo 的 `permalinks` 设置决定，与主题无关。保留该设置，旧链接就会继续有效。
- 对比迁移前后 `/sitemap.xml` 中的页面列表。
- 分别在浅色和深色模式下打开一篇包含图片、代码和表格的文章。
