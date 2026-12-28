---
title: "Blowfish 3.14: 誰にでも使える検索とコードブロック、ダウンロードボタン、ダークモードからの印刷"
description: "Blowfish 3.14 では、検索結果をスクリーンリーダーに通知し、コードのコピーボタンをキーボードで使えるようにし、ボタンにアイコンとリリースバージョンを追加し、ダークモードからでも明るい色で印刷し、インライン CSS と Umami のオプションを追加しました。"
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.14 をリリースしました。検索とコードブロックのアクセシビリティ改善を続け、`button` ショートコードにアイコンと最新リリースのバージョン表示を追加し、ダークモードからの印刷を修正し、2 つのオプション設定を追加しています。破壊的な変更はありません。
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
GitHub のリリースノート
{{< /button >}}

## 検索結果を伝えるように

これまで検索結果はスクリーンリーダーに何も伝えずに表示され、一致しない検索では空のパネルが残り、まだ検索していない状態と見分けがつきませんでした。

現在は入力が少し止まると、スクリーンリーダーが結果の件数を読み上げます（例: 「結果: 24 件」）。一致するものがない場合は「結果が見つかりません」が画面にも表示されます。どちらのメッセージもテーマの 36 言語すべてに翻訳されています。

## コードのコピーボタンをキーボードで使えるように

コードブロックのコピーボタンはマウス利用者しか使えませんでした。タブ順からも外れる方法で隠されていたためです。現在は `Tab` で移動でき、フォーカスを受けると表示され、コピー後もページ先頭に戻らずフォーカスを保ち、スクリーンリーダーに「コピーしました」と通知します。マウスでの使い方は変わりません。

どちらも [Timdebruijn](https://github.com/Timdebruijn) さんのおかげです。ありがとうございます。

## アイコンとリリースバージョン付きのダウンロードボタン

`button` ショートコードに `icon`、`iconPosition`、`version`、`repo` の 4 つのオプションパラメータが追加されました。`version="latest"` と GitHub、Codeberg、またはその他の Forgejo/Gitea のリポジトリを指定すると、Blowfish はサイトのビルド時に最新リリースを取得してバッジとして表示します:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
ダウンロード
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
ダウンロード
{{< /button >}}

フォールバックとして `params.release.version` を、オフラインビルドには `params.release.lookup = false` を設定できます。すべてのオプションは [`button` ショートコードのドキュメント]({{< ref "docs/shortcodes-layout#button" >}}) を参照してください。

この機能を作ってくれた [head1328](https://github.com/head1328) さん、ありがとうございます。

## ダークモードからの印刷

ダークモードでページを印刷すると、白い紙に白い見出しが印刷されていました。印刷時にはダークモードのスタイルがすべて無効になったので、ダークモードからでもライトモードと同じように印刷されます。

## オプションのインライン CSS

新しい `inlineCSS` オプションは、スタイルシートをリンクする代わりにページ内に書き込み、レンダリングをブロックするリクエストを 1 つ減らします:

```toml
inlineCSS = true
```

デフォルトでは無効です。各ページが大きくなり、CSS がページ間でキャッシュされなくなるため、有効にする前に計測してください。注意点は [設定のドキュメント]({{< ref "docs/configuration" >}}) にあります。

このオプションを追加してくれた [alrayyes](https://github.com/alrayyes) さん、ありがとうございます。

## Umami: 送信前にデータを変更

Umami Analytics に新しい `beforeSend` オプションが加わりました。Umami が送信前に呼び出す JavaScript 関数の名前を指定することで、記録される内容をサイト側で変更または破棄できます。たとえばクエリ文字列に含まれるトークンを解析データに残さないようにできます:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Umami 2.18 以降が必要です。完全な例は [パーシャルのドキュメント]({{< ref "docs/partials#umami-analytics" >}}) にあります。

このオプションとダークモード印刷の修正を担当してくれた [acpuchades](https://github.com/acpuchades) さん、ありがとうございます。

## 細かな修正

- オランダ語の「更新日」のラベルが正しく「Bijgewerkt」になりました。
- これらの機能のドキュメントは、ドキュメントのすべての言語で読めるようになりました。

## ライブラリの更新

- Mermaid 13.0.0

サポートする Hugo のバージョン範囲は 0.170.0 から 0.173.0 になりました。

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

今回のリリースに貢献してくれた [Timdebruijn](https://github.com/Timdebruijn)、[head1328](https://github.com/head1328)、[acpuchades](https://github.com/acpuchades)、[alrayyes](https://github.com/alrayyes) の皆さん、そして問題を報告し変更をレビューしてくれたすべての方に感謝します。
