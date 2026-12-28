---
title: "配方"
weight: 155
draft: false
description: "常见类型网站的完整配置，可直接复制。"
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["配置", "文档"]
---

每个配方只列出与默认值不同的设置。这些设置写在 `config/_default/params.toml` 中。如果整个网站都在一个 `hugo.toml` 中配置，请在每个表名前加上 `params.`，例如 `[params.homepage]`。

## 带首页的博客

一个刊头、一篇大幅头条文章，其余文章以卡片显示。

```toml
mainSections = ["posts"]

[homepage]
  layout = "editorial"
  showRecent = true
  showRecentTitle = false
  showRecentItems = 7
  magazineView = true
  showMoreLink = true
  showMoreLinkDest = "/posts/"

[list]
  magazineView = true

[taxonomy]
  showArticles = true
  orderByCount = true
```

## 文档

页面按你指定的顺序排列，带有目录，并且每个页面都有编辑链接。

```toml
[header]
  layout = "fixed"

[article]
  showDate = false
  showAuthor = false
  showTableOfContents = true
  showBreadcrumbs = true
  showEdit = true
  editURL = "https://github.com/you/your-site/edit/main/content"

[list]
  orderByWeight = true
  groupByYear = false
  showDescription = true
```

请在每个页面的扉页参数中设置 `weight` 和 `description`。上一篇和下一篇链接也遵循相同的顺序。

## 作品集

以卡片展示项目。托管在其他地方的项目会直接链接到其网站。

```toml
mainSections = ["projects"]

[homepage]
  layout = "profile"
  showRecent = true
  cardView = true

[list]
  cardView = true
  groupByYear = false
  showDescription = true
```

```yaml
# content/projects/lemonade/index.md
title: "柠檬水"
description: "一款酸味水果食谱应用。"
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## 照片页面

使用全部宽度的页面，以图库展示其 `photos` 文件夹中的所有图片。

```md
---
title: "冰岛"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## 嵌套文件夹中的笔记

用一个列表显示所有笔记，无论文件夹嵌套多深。请将以下内容写入 `content/notes/_index.md` 的扉页参数：

```yaml
title: "笔记"
includeSubsections: true
cascade:
  showDescription: true
```

## 使用 giscus 评论

在 [giscus.app](https://giscus.app) 上生成配置，然后将它提供的脚本粘贴到 `layouts/partials/comments.html` 中：

```html
<script
  src="https://giscus.app/client.js"
  data-repo="you/your-site"
  data-repo-id="..."
  data-category="Comments"
  data-category-id="..."
  data-mapping="pathname"
  data-theme="preferred_color_scheme"
  crossorigin="anonymous"
  async></script>
```

```toml
[article]
  showComments = true
```

如果某个页面不需要评论，请在其扉页参数中设置 `showComments: false`。
