---
title: "ショートコード：画像と動画"
weight: 63
draft: false
description: "カルーセル、ギャラリー、図、動画プレーヤー。"
featureimage: "images/v3/shortcodes-media.jpg"
slug: "shortcodes-media"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## カルーセル

`carousel` は、複数の画像をインタラクティブで魅力的に表示するために使用されます。これにより、ユーザーは画像1枚分の縦方向のスペースのみを使って、複数の画像をスライドさせながら表示できます。すべての画像は、親コンポーネントの幅いっぱいに、設定したアスペクト比（デフォルトは `16:9`）で表示されます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `images`      | **必須** 画像名または URL に一致する正規表現文字列。                                                        |
| `captions` | **オプション。** `キー:キャプション` の組のリスト。キーには画像のファイル名（ローカル画像）または完全な URL（リモート画像）を指定します。Markdown を使えます。 |
| `aspectRatio` | **オプション** カルーセルのアスペクト比。デフォルトでは `16-9` に設定されています。 |
| `interval` | **オプション。** スライドの間隔（ミリ秒）。デフォルトは `2000`（2 秒）です。`0` で自動再生を無効にします。読者がスライドを選んだときや、動きを減らす設定を有効にしているときも自動再生は止まります。 |
<!-- prettier-ignore-end -->

キャプションはキーで対応付けられます。ローカル画像にはファイル名（例: `01.jpg`）を、リモート画像には完全な URL を使用します。

**例1:** 16:9 のアスペクト比と画像を個別に指定したリスト

```md
{{</* carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" */>}}
```

{{< carousel images="{https://cdn.pixabay.com/photo/2016/12/11/12/02/mountains-1899264_960_720.jpg,gallery/03.jpg,gallery/01.jpg,gallery/02.jpg,gallery/04.jpg}" >}}

**例2:** 21:9 のアスペクト比と正規表現による画像のリスト

```md
{{</* carousel images="gallery/*" aspectRatio="21-9" interval="2500" */>}}
```

{{< carousel images="gallery/*" aspectRatio="21-9" interval="2500" >}}

**例3:** キャプションの追加

```md
{{</* carousel images="gallery/*" captions="{01.jpg:*書式*付きの最初の画像,02.jpg:[リンク](https://example.com)付きの 2 番目の画像}" */>}}
```

{{< carousel images="gallery/*" captions="{01.jpg:*書式*付きの最初の画像,02.jpg:[リンク](https://example.com)付きの 2 番目の画像}" >}}

## Figure

Blowfish には、コンテンツに画像を追加するための `figure` ショートコードが含まれています。このショートコードは、追加のパフォーマンス上の利点を提供するために、基本の Hugo 機能を置き換えます。

提供された画像がページリソースである場合、Hugo Pipes を使用して最適化され、さまざまなデバイス解像度に適した画像を提供するために拡大縮小されます。静的アセットまたは外部画像への URL が提供された場合、Hugo による画像処理なしにそのまま含まれます。

`figure` ショートコードは、次のパラメータを受け付けます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `src` | **必須** 画像のローカルパス/ファイル名または URL。パスとファイル名を指定すると、テーマは次の優先順位を使用して画像の特定を試みます。まず、ページにバンドルされた[ページリソース](https://gohugo.io/content-management/page-resources/)として、次に `assets/` ディレクトリ内のアセット、最後に `static/` ディレクトリ内の静的画像。 |
| `alt` | 画像の[代替テキスト](https://moz.com/learn/seo/alt-text)。 |
| `caption` | 画像の下に表示される画像キャプションの Markdown。 |
| `class` | 画像に適用する追加の CSS クラス。 |
| `figureClass` | 画像を囲む `<figure>` 要素に追加する CSS クラス。ギャラリーで便利です。 |
| `href` | 画像をリンクする URL。 |
| `target` | `href` URL のターゲット属性。 |
| `nozoom` | `nozoom=true` は、画像の「ズーム」機能を無効にします。これは、`href` リンクと組み合わせて使用するのが最も役立ちます。 |
| `default` | Hugoのデフォルトの `figure` の動作に戻すための特別なパラメータ。`default=true` を指定し、通常の [Hugo ショートコード構文](https://gohugo.io/content-management/shortcodes/#figure)を使用します。 |
<!-- prettier-ignore-end -->

Blowfish は、標準の Markdown 構文を使用して含まれる画像の自動変換もサポートしています。次の形式を使用するだけで、テーマが処理してくれます。

```md
![代替テキスト](image.jpg "画像キャプション")
```

**例:**

```md
{{</* figure
    src="abstract.jpg"
    alt="抽象的な紫のアートワーク"
    caption="Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)"
    */>}}

<!-- または -->

![抽象的な紫のアートワーク](abstract.jpg "Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)")
```

{{< figure src="abstract.jpg" alt="抽象的な紫のアートワーク" caption="Photo by [Jr Korpa](https://unsplash.com/@jrkorpa) on [Unsplash](https://unsplash.com/)" >}}

## ギャラリー

`gallery` を使用すると、複数の画像を一度に、レスポンシブな方法で、より多様で興味深いレイアウトで紹介できます。

ギャラリーに画像を追加するには、各画像に `img` タグを使用し、ギャラリーが各画像の列幅を識別できるように `class="grid-wXX"` を追加します。デフォルトで使用可能な幅は 10% から始まり、5% 刻みで最大 100% までです。たとえば、幅を 65% に設定するには、クラスを `grid-w65` に設定します。さらに、3列のギャラリーを構築するために、33% と 66% の幅も使用できます。また、Tailwind のレスポンシブインジケーターを活用して、レスポンシブグリッドを作成することもできます。

キャプションが必要な場合は、ギャラリー内で `figure` ショートコードを使用できます。その際は、`figureClass` で `figure` にグリッドの幅を設定し、`caption` にテキストを指定します。

フォルダ内の画像をまとめて表示するには、`img` タグの代わりに `images` を使います。キャプションは[ページリソース](https://gohugo.io/content-management/page-resources/#metadata)の画像の `title`、代替テキストは `params.alt` から取得されます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `images` | ページバンドル内の画像に一致するパターン。例：`gallery/*`。 |
| `columns` | 列数。`1` から `5` まで。デフォルトは `3`。小さい画面では最大 2 列です。 |
<!-- prettier-ignore-end -->

```md
{{</* gallery images="gallery/*" columns="4" /*/>}}
```

{{< gallery images="gallery/*" columns="4" />}}

**例1: 通常のギャラリー**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
  <img src="gallery/04.jpg" class="grid-w33" />
  <img src="gallery/05.jpg" class="grid-w33" />
  <img src="gallery/06.jpg" class="grid-w33" />
  <img src="gallery/07.jpg" class="grid-w33" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
  <img alt="" src="gallery/04.jpg" class="grid-w33" />
  <img alt="" src="gallery/05.jpg" class="grid-w33" />
  <img alt="" src="gallery/06.jpg" class="grid-w33" />
  <img alt="" src="gallery/07.jpg" class="grid-w33" />
{{< /gallery >}}

<br/><br/><br/>

**例2: レスポンシブギャラリー**

```md
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{</* /gallery */>}}
```

{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/02.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/03.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/04.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/05.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/06.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
  <img alt="" src="gallery/07.jpg" class="grid-w50 md:grid-w33 xl:grid-w25" />
{{< /gallery >}}

<br/><br/><br/>

**例3: キャプション付きギャラリー（`figure` を使用）**

```md
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" alt="ギャラリー画像 1" caption="最初のキャプション" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/02.jpg" alt="ギャラリー画像 2" caption="2 番目のキャプション" figureClass="grid-w33" */>}}
  {{</* figure src="gallery/03.jpg" alt="ギャラリー画像 3" caption="3 番目のキャプション" figureClass="grid-w33" */>}}
{{</* /gallery */>}}
```

{{< gallery >}}
  {{< figure src="gallery/01.jpg" alt="ギャラリー画像 1" caption="最初のキャプション" figureClass="grid-w33" >}}
  {{< figure src="gallery/02.jpg" alt="ギャラリー画像 2" caption="2 番目のキャプション" figureClass="grid-w33" >}}
  {{< figure src="gallery/03.jpg" alt="ギャラリー画像 3" caption="3 番目のキャプション" figureClass="grid-w33" >}}
{{< /gallery >}}

## Video

Blowfish には、ローカルまたは外部の動画を本文に埋め込むための `video` ショートコードがあります。ショートコードは `<figure>` で包んだレスポンシブな動画プレーヤーと、任意のキャプションを出力します。

`video` ショートコードは次のパラメータを受け取ります:

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `src` | **必須。** 動画のURLまたはローカルパス。ローカルの検索順: ページリソース → `assets/` → `static/`。 |
| `poster` | 任意のポスター画像URLまたはローカルパス。省略時は、ページバンドル内で同名の画像を試します。 |
| `caption` | 動画下に表示するMarkdownキャプション（任意）。 |
| `autoplay` | `true`/`false`。`true` で自動再生。既定: `false`。 |
| `loop` | `true`/`false`。`true` でループ再生。既定: `false`。 |
| `muted` | `true`/`false`。`true` でミュート。既定: `false`。 |
| `controls` | `true`/`false`。`true` でブラウザ標準の再生コントロールを表示。既定: `true`。 |
| `playsinline` | `true`/`false`。`true` でモバイルのインライン再生。既定: `true`。 |
| `preload` | `metadata`（情報のみ読み込み）、`none`（帯域節約）、`auto`（より多く事前読み込み）。既定: `metadata`。 |
| `start` | 任意の開始秒。 |
| `end` | 任意の終了秒。 |
| `ratio` | プレーヤーの予約アスペクト比。`16/9`、`4/3`、`1/1`、またはカスタム `W/H` に対応。既定: `16/9`。 |
| `fit` | 比率への収まり方: `contain`（切り抜きなし）、`cover`（切り抜いて埋める）、`fill`（引き伸ばす）。既定: `contain`。 |
<!-- prettier-ignore-end -->

ブラウザが動画を再生できない場合、プレーヤーは英語の簡潔なフォールバック文とダウンロードリンクを表示します。

**例:**

```md
{{</* video
    src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
    poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
    caption="**パブリックドメインのデモ** — CC0 の動画とポスター。"
    loop=true
    muted=true
*/>}}
```

{{< video
  src="https://upload.wikimedia.org/wikipedia/commons/5/5a/CC0_-_Public_Domain_Dedication_video_bumper.webm"
  poster="https://upload.wikimedia.org/wikipedia/commons/e/e0/CC0.jpg"
  caption="**パブリックドメインのデモ** — CC0 の動画とポスター。"
  loop=true
  muted=true
>}}

## Youtube Lite

[lite-youtube-embed](https://github.com/paulirish/lite-youtube-embed) ライブラリを使用して YouTube 動画を埋め込むためのショートカット。このライブラリは、標準の YouTube 埋め込みの軽量な代替手段であり、より高速で効率的になるように設計されています。

<!-- prettier-ignore-start -->
| パラメータ | 説明                                  |
| --------- | -------------------------------------------- |
| `id`      | [文字列] 埋め込む YouTube 動画の ID。          |
| `label`   | [文字列] 動画のラベル                 |
| `params`  | [文字列] 動画再生のための追加パラメータ |
<!-- prettier-ignore-end -->

**例1:**

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" >}}

**例2:**

以下に示すように、`params` 変数に Youtube のすべての[プレーヤーパラメータ](https://developers.google.com/youtube/player_parameters#Parameters)を使用できます。

> この動画は130秒(2分10秒)後に開始されます。

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130" */>}}
```

> この動画には UI コントロールがなく、130秒後に再生が開始され、10秒後に停止します。

以下に示すように複数のオプションを連結するには、それらの間に `&` 文字を追加する必要があります。

```md
{{</* youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130&end=140&controls=0" */>}}
```

{{< youtubeLite id="SgXhGb-7QbU" label="Blowfish-tools demo" params="start=130&end=140&controls=0" >}}

詳細については、[youtubeLite GitHub リポジトリ](https://github.com/paulirish/lite-youtube-embed/blob/master/readme.md#custom-player-parameters)および Youtube の[プレーヤーパラメータ](https://developers.google.com/youtube/player_parameters#Parameters)ページを参照してください。
