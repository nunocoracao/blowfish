---
title: "Blowfish 3.12: アクセシブルな外部リンクと充実した llms.txt"
description: "Blowfish 3.12 では、リンクが新しいタブで開くことをスクリーンリーダーの利用者に伝え、llms.txt にページの説明を追加し、同梱ライブラリを更新しました。"
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 をリリースしました。アクセシビリティの改善が 1 件、より便利になった `llms.txt`、同梱ライブラリの更新という小さなリリースで、破壊的変更はありません。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
GitHub のリリースノート
{{< /button >}}

## 外部リンクが新しいタブで開くことを通知

Blowfish は既定で、Markdown の外部リンクを新しいタブで開きます。これまではスクリーンリーダーの利用者にそのことが伝わらず、「戻る」ボタンが効かない新しいタブに移動してしまうことがありました。

3.12 からは、これらのリンクに翻訳済みの「(新しいタブで開きます)」という注記が付き、スクリーンリーダーがリンクテキストの後に読み上げます。注記はページ上には表示されず、検索インデックス、RSS フィード、要約にも含まれません。テーマが対応する 36 言語すべてで利用できます。

この注記は既存の `article.externalLinkForceNewTab` オプションに従います。オフにすると、新しいタブで開く動作と注記の両方が無効になります:

```toml
[article]
  externalLinkForceNewTab = false
```

このコントリビューションを寄せてくれた [Timdebruijn](https://github.com/Timdebruijn) さんに感謝します。

## llms.txt にページの説明を追加

サイトで `llms.txt` を公開している場合、各エントリーの末尾にページの `description`、または説明がない場合は要約から取った短い注記が付くようになりました:

```text
- [インストール](https://example.com/docs/installation/): Blowfish テーマのインストール方法。
```

どちらもないページは、これまでどおりに出力されます。より良い結果を得るには、ページに簡潔な `description` を設定してください。[PierreMesure](https://github.com/PierreMesure) さん、ありがとうございます。

## ライブラリの更新

テーマに同梱しているライブラリを更新しました:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (このバージョンでは iPhone と iPad の Safari での再生開始の仕組みが変わります)

対応する Hugo のバージョン範囲は 0.168.0 から 0.171.0 になりました。

## このサイトにブログができました

このサイトの「ガイド」セクションは、いまお読みのブログになりました。以前の `/guides/` へのリンクはこちらにリダイレクトされます。コミュニティからの投稿を歓迎しています。[記事の書き方はこちら]({{< ref "blog/template" >}})。

## アップグレード方法

Blowfish を Hugo モジュールとしてインストールしている場合:

```shell
hugo mod get -u
```

Git サブモジュールとしてインストールしている場合:

```shell
git submodule update --remote --merge
```

Blowfish 2 から移行する場合は、先に[アップグレードガイド]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})をご覧ください。

## 謝辞

このリリースでは 4 名が初めてコントリビュートしてくれました: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn)。ありがとうございます。問題を報告し、変更をレビューしてくださった皆さんにも感謝します。
