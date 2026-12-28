---
title: "ショートコード：リンクとリポジトリのカード"
weight: 64
draft: false
description: "ウェブページとリポジトリのプレビューカード。"
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Ansible Galaxy カード

`ansible` は、[Ansible Galaxy](https://galaxy.ansible.com/) のエントリのカードをレンダリングします。データはビルド時に取得されます。`role` または `collection` パラメータのいずれかを受け付け、どちらも `namespace.name` 形式で指定します。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [文字列] `namespace.name` 形式の Galaxy ロール。例: `geerlingguy.docker` |
| `collection` | [文字列] `namespace.name` 形式の Galaxy コレクション。例: `community.general` |
<!-- prettier-ignore-end -->

1回の呼び出しで `role` または `collection` のどちらか一方だけを指定してください。

カードのすべての値は、Hugo の `resources.GetRemote` によってビルド時に取得されます。Galaxy はクロスオリジンリクエストを許可していないため、カードはブラウザ上では更新されません。値を更新するにはサイトを再ビルドしてください。

**例1:** ロール

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**例2:** コレクション

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg カード

`codeberg` を使用すると、Codeberg API を介して Codeberg リポジトリをすばやくリンクでき、スターやフォークなどの統計に関するリアルタイムの更新を提供できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [文字列] `username/repo` 形式の Codeberg リポジトリ |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```
{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo カード

`forgejo` を使用すると、forgejo API を介して Forgejo リポジトリをすばやくリンクでき、スターやフォークなどの統計をリアルタイムで更新できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [文字列] `username/repo` 形式の forgejo リポジトリ|
| `server`  | [文字列] `https://codeberg.org` のようなサーバー URL|
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```
{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea カード

`gitea` を使用すると、gitea API を介して Gitea リポジトリをすばやくリンクでき、スターやフォークなどの統計をリアルタイムに更新できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [文字列] `username/repo` 形式の gitea リポジトリ  |
| `server`  | [文字列] `https://git.fsfe.org` のようなサーバー URL       |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```
{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub カード

`github` を使用すると、github リポジトリをすばやくリンクでき、スター数やフォーク数などの統計情報をリアルタイムで表示および更新できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [文字列] `username/repo` 形式の github リポジトリ |
| `showThumbnail` | **オプション** [ブール値] リポジトリのサムネイルを表示するかどうか。デフォルトは `true`。 |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab カード

`gitlab` を使用すると、GitLab プロジェクト (リポジトリの GitLab 用語) をすばやくリンクできます。
スター数やフォーク数などのリアルタイムの統計情報を表示します。
`github` とは異なり、プロジェクトの主要なプログラミング言語を表示することはできません。
最後に、`api/v4/projects/` エンドポイントが利用可能である限り、カスタム GitLab インスタンス URL を指定できるため、このショートコードはほとんどのセルフホスト/エンタープライズデプロイメントと互換性があります。

<!-- prettier-ignore-start -->
| パラメータ   | 説明                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [文字列] GitLab の数値 ProjectID                                       |
| `baseURL`   | [文字列] オプションの GitLab インスタンス URL。デフォルトは `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face カード

`huggingface` を使用すると、Hugging Face のモデルやデータセットを素早くリンクし、いいね数やダウンロード数などのリアルタイム情報を表示できます。

| パラメータ | 説明                                                          |
|-----------|---------------------------------------------------------------|
| `model`   | [文字列] `ユーザー名/モデル名` の形式での Hugging Face モデル  |
| `dataset` | [文字列] `ユーザー名/データセット名` の形式での Hugging Face データセット |

**注意:** `model` または `dataset` パラメータのどちらか一方を使用してください。

**例1（モデル）:**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**例2（データセット）:**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## リンクカード

`linkCard` は、他のサイトのページをプレビューカードとして表示します。タイトル、説明、画像はサイトのビルド時にそのページの Open Graph タグから取得されるため、読者がそのサイトから何かを読み込むことはありません。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `url` | **必須。** ページのアドレス |
| `title` | ページのタイトルを置き換えます |
| `description` | ページの説明を置き換えます |
| `image` | 画像をページバンドルのファイル、`assets/` のファイル、または URL に置き換えます。`"false"` で画像を非表示にします |
<!-- prettier-ignore-end -->

ページにアクセスできない場合、ビルド時に警告が表示され、カードには指定した内容、なければアドレスが表示されます。

**例:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
