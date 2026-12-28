---
title: "他のテーマからの乗り換え"
weight: 25
draft: false
description: "PaperMod、Congo、Stack の設定が Blowfish では何という名前かを紹介します。"
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["installation", "docs"]
---

Markdown はそのまま使えます。変わるのは、設定、フロントマターの一部のキー、そして以前のテーマに付属していたショートコードです。

1. 公開中のサイトに影響しないよう、ブランチで作業します。
2. 以前の `layouts/` フォルダと `assets/` フォルダを別の場所に移します。これらのフォルダにあるファイルは Blowfish のファイルを置き換えてしまいます。
3. Blowfish をインストールし、[クイックスタート]({{< ref "docs/quick-start" >}})の小さな設定から始めます。
4. 以下の表に従って、設定とフロントマターの名前を変更します。
5. `hugo server` を実行します。見つからないショートコードがあれば、Hugo がファイル名と行番号とともにすべて表示します。

## 画像

記事のメイン画像の設定方法は、3 つのテーマでそれぞれ異なります。Blowfish は、記事のフォルダ内で `feature` で始まる名前の画像を探します。そのためには、`posts/hello/index.md` のように、記事が専用のフォルダに入っている必要があります。別の場所にある画像を指定するには、フロントマターで `featureimage` を使用します。

## PaperMod から

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | 記事と同じ場所に置いた `feature*` という名前の画像、または `featureimage` |
| `cover.caption` | `featureimagecaption`。`heroStyle: "big"` のときに表示されます |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`、`ShowWordCount` | `showReadingTime`、`showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`、`editPost.appendFilePath` | `editURL`、`editAppendPath`。`showEdit` を有効にします |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` と `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`。テキストは `content/_index.md` に書きます |
| `socialIcons` | `params.author` の `links` |
| `content/search.md` | 不要です。`enableSearch` を設定し、`outputs.home` に `JSON` を残します |
| `content/archives.md` | 不要です。`list.groupByYear` を設定します |

PaperMod では、これらのほとんどを `params` でサイト全体に設定します。Blowfish では、記事に関する設定は `params.article` に置き、フロントマターでページごとに変更できます。

## Congo から

Blowfish は Congo をもとに始まったため、`config/_default` フォルダの構成を含め、ほとんどの設定が同じ名前です。

| Congo | Blowfish |
| --- | --- |
| 名前が `feature*`、`cover*`、`thumbnail*` の画像 | 同じ名前がそのまま使えます |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` または `"hybrid"` | `header.layout = "basic"`。小さな画面では自動的にメニューボタンになります |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | 言語ファイルの `logo` |
| `plausibleAnalytics` | `layouts/partials/extend-head.html` にスクリプトを追加します |
| `profile` ショートコード | ありません。`profile` トップページのレイアウトを使用します |

`alert`、`badge`、`button`、`chart`、`figure`、`gist`、`icon`、`katex`、`lead`、`mermaid` のショートコードは、どちらのテーマにもあります。

## Stack から

| Stack | Blowfish |
| --- | --- |
| `image` | 記事と同じ場所に置いた `feature*` という名前の画像、または `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | [`katex`]({{< ref "docs/shortcodes-code#katex" >}}) ショートコードをページ内の任意の場所に 1 回 |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`。お使いのサービスのコードを `layouts/partials/comments.html` に置きます |
| `widgets` の `search` | `enableSearch` |
| `widgets` の `archives` | `list.groupByYear` |
| `widgets` の `categories` または `tag-cloud` | `pageRef = "categories"` または `"tags"` を指定したメニュー項目 |
| `youtube` ショートコード | Hugo 標準の `youtube`、または `youtubeLite` |
| `quote` ショートコード | Markdown の引用 |

Blowfish には、ウィジェットを置くサイドバーはありません。

## 結果を確認する

- ページのアドレスは、テーマではなく、コンテンツと Hugo の `permalinks` 設定で決まります。この設定を維持すれば、古いリンクは引き続き機能します。
- 移行の前後で `/sitemap.xml` のページ一覧を比較します。
- 画像、コード、表を含む記事を、ライトモードとダークモードの両方で開いて確認します。
