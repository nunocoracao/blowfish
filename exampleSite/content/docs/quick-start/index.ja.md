---
title: "クイックスタート"
weight: 15
draft: false
description: "5 分でゼロからサイトを動かします。"
featureimage: "images/v3/quick-start.jpg"
slug: "quick-start"
tags: ["installation", "docs"]
---

[Git](https://git-scm.com/) と [Hugo](https://gohugo.io/installation/) 0.169.0 以降が必要です。対話形式で設定したい場合は、代わりに `npx blowfish-tools new mysite` を実行して質問に答えてください。

## サイトを作成する

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## 設定する

`hugo.toml` の内容をすべて次のものに置き換えます。

```toml
baseURL = "https://example.com/"
locale = "ja"
title = "マイサイト"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: 検索インデックス

[params]
  colorScheme = "ocean"

[params.author]
  name = "あなたの名前"
  headline = "ひとこと自己紹介"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "記事"
  pageRef = "posts"
```

## 記事を書く

```shell
hugo new content posts/hello/index.md
```

`content/posts/hello/index.md` に数行のテキストを追加し、サーバーを起動します。`-D` を付けると下書きも表示されます。

```shell
hugo server -D
```

Hugo が表示するアドレスを開きます。記事に画像を付けるには、`feature.jpg` のように `feature` で始まる名前の画像を `index.md` と同じ場所に保存します。

## 次のステップ

デフォルト値はテーマが提供するため、すべての設定がこの 1 つのファイルで機能します。大きなサイトでは[設定を複数のファイルに分ける]({{< ref "docs/installation#テーマ設定ファイルを作成する" >}})こともよくあります。

- [トップページのレイアウト]({{< ref "docs/homepage-layout" >}})を選ぶ。
- [設定]({{< ref "docs/configuration" >}})で項目を調べる。
- [ショートコード]({{< ref "docs/shortcodes" >}})でコンテンツを充実させる。
- [ホスティングとデプロイ]({{< ref "docs/hosting-deployment" >}})でサイトを公開する。
