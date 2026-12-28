---
title: "Blowfish 3.15: ドル記号の数式、わかりやすいメニュー、Windows でのビルド修正"
description: "Blowfish 3.15 では、$...$ による行内数式をオプションで追加し、言語メニューの役割と現在のページをスクリーンリーダーに伝え、Windows でのビルドを修正し、サブフォルダーにあるサイトでも記事カードを表示するようにしました。"
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 をリリースしました。ドル記号 1 つで行内数式を書けるオプションを追加し、スクリーンリーダーやキーボードの利用者にとってメニューをわかりやすくし、Windows でのビルドエラーを修正しています。破壊的な変更はありません。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
GitHub のリリースノート
{{< /button >}}

## ドル記号 1 つで書く行内数式

多くの Markdown ツールは行内数式を `$x_i$` と書きます。これまで Blowfish では `\(x_i\)` と書く必要があり、取り込んだノートを書き直さなければなりませんでした。新しいオプションを有効にすると、`katex` ショートコードを使うページで両方の書き方が使えます。

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

`$5 と $10` のように 1 つの文に金額が 2 つあると数式と誤認されることがあるため、デフォルトでは無効です。詳しくは[ショートコードのドキュメント]({{< ref "docs/shortcodes" >}})をご覧ください。

このオプションを追加してくれた [twj-ink](https://github.com/twj-ink) に感謝します。

## 現在地を伝えるメニュー

言語メニューは、これまで「JA」としか読み上げられませんでした。スクリーンリーダーは「言語: JA」という名前と、リストが開いているかどうかを伝えるようになりました。フォーカスが中にあるときは `Escape` で閉じます。新しいラベルはテーマの 36 言語すべてに翻訳されています。

メインメニュー、サブナビゲーション、フッターのリンクも、現在のページやセクションをスクリーンリーダーに伝えます。見た目は変わりません。

## 検索を閉じるとフォーカスが戻る

何にもフォーカスがない状態で `/` や `Ctrl`/`Cmd` + `K` を使って検索を開くと、閉じた後の `Tab` でページの末尾に移動していました。今後は検索ボタンにフォーカスが移り、ページはスクロールしません。

これらすべてに取り組んでくれた [Timdebruijn](https://github.com/Timdebruijn) に感謝します。

## Windows で再びビルドできるように

3.14.0 以降、Git がテーマを Windows の改行コードでチェックアウトした場合、Windows でサイトのビルドに失敗していました。この問題を修正しました。

修正してくれた [vsrupeshkumar](https://github.com/vsrupeshkumar) に感謝します。

## サブフォルダーにあるサイトの記事カード

`example.org/blog/` のようなパスの下にあるサイトでは、リンクにそのパスを含めないと `article` ショートコードに何も表示されませんでした。今後はパスを省略でき、パスを含むリンクもそのまま使えます。

このようなサイトをアップグレードする前に、1 つ確認してください。互いを埋め込み合う 2 つの記事があると、ビルドが止まったままになります。パスのないサイトでは以前から起きていた問題で、今後はパスのあるサイトでも起こる可能性があります。

修正してくれた [tiennm99](https://github.com/tiennm99) に感謝します。

## 細かな修正

- 多言語サイトで、ライト/ダーク切り替えボタンのラベルがページの言語のまま表示されるようになりました。
- ベンガル語のフッターに、テーマ名が再び表示されるようになりました。
- Ansible Galaxy に障害が起きても、1 ページに複数の `ansible` カードがあるサイトのビルドが失敗しなくなりました。

サポートする Hugo のバージョン範囲は 0.170.0 から 0.173.1 になりました。

## アップグレード方法

Blowfish を Hugo モジュールとしてインストールした場合:

```shell
hugo mod get -u
```

Git サブモジュールとしてインストールした場合:

```shell
git submodule update --remote --merge
```

Blowfish 2 から移行する場合は、先に[アップグレードガイド]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})に従ってください。

## ありがとうございます

今回のリリースに貢献してくれた [Timdebruijn](https://github.com/Timdebruijn)、[twj-ink](https://github.com/twj-ink)、[vsrupeshkumar](https://github.com/vsrupeshkumar)、[tiennm99](https://github.com/tiennm99)、[ahugais](https://github.com/ahugais) の皆さん、そして問題を報告し変更をレビューしてくれたすべての方に感謝します。
