---
title: "レシピ"
weight: 155
draft: false
description: "よくある種類のサイト向けの、そのままコピーできる設定一式。"
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["config", "docs"]
---

各レシピには、デフォルトと異なる設定だけを載せています。設定は `config/_default/params.toml` に記述します。サイト全体を 1 つの `hugo.toml` で設定している場合は、`[params.homepage]` のように、すべてのテーブル名の前に `params.` を付けてください。

## フロントページのあるブログ

題字、大きな先頭記事 1 つ、残りはカードで表示します。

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

## ドキュメント

ページを好きな順番で並べ、目次と、各ページの編集リンクを表示します。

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

すべてのページのフロントマターに `weight` と `description` を設定してください。前後のページへのリンクも同じ順番になります。

## ポートフォリオ

プロジェクトをカードで表示します。別の場所で公開しているプロジェクトは、そのサイトに直接リンクします。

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
title: "レモネード"
description: "酸っぱい果物のためのレシピアプリ。"
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## 写真ページ

全幅を使い、`photos` フォルダ内のすべての画像をギャラリーで表示するページです。

```md
---
title: "アイスランド"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## 入れ子のフォルダにあるノート

フォルダの深さに関係なく、すべてのノートを 1 つのリストにまとめます。`content/notes/_index.md` のフロントマターに次のように記述します。

```yaml
title: "ノート"
includeSubsections: true
cascade:
  showDescription: true
```

## giscus によるコメント

[giscus.app](https://giscus.app) で設定を作成し、表示されたスクリプトを `layouts/partials/comments.html` に貼り付けます。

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

コメントを表示したくないページでは、フロントマターに `showComments: false` を設定します。
