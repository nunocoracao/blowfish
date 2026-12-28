---
title: "ショートコード：レイアウト"
weight: 61
draft: false
description: "アコーディオン、タブ、ステップ、タイムライン、ボタン、記事リスト。"
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## アコーディオン

`accordion` は折りたたみ可能なパネルのセットを作成します。各項目は `accordionItem` サブショートコードで定義します。`mode` パラメータで、複数の項目を同時に開けるかどうかを制御できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --------- | --------------------------------------------------------------------------------------------------- |
| `mode`       | **オプション** `collapse`(1つのみ開く)または `open`(複数開く)。デフォルトは `collapse` です。 |
| `separated`  | **オプション** `true` にすると各項目が個別のカードとして表示されます。デフォルトは `false`(連結リスト)です。 |
<!-- prettier-ignore-end -->

`accordionItem` のパラメータ:

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --------- | --------------------------------------------------------------------------------------------------- |
| `title`   | **必須** 項目のヘッダーに表示されるタイトル。 |
| `open`    | **オプション** `true` に設定すると、その項目がデフォルトで開いた状態になります。 |
| `header`  | **オプション** `title` のエイリアス。他のショートコードとの互換性のために残されています。 |
| `icon`    | **オプション** タイトルの前に表示するアイコン名。 |
| `align`   | **オプション** 項目内のテキストの配置: `left`、`center`、`right` |
<!-- prettier-ignore-end -->

**例1:** `mode="open"`(複数の項目を同時に開ける)+ `separated=true`

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Markdown example" icon="code" open=true */>}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Shortcode example" md=false */>}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{</* alert */>}}This is an inline alert.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Markdown example" icon="code" open=true >}}
  This item demonstrates Markdown rendering:
  - **Bold text**
  - Lists
  - `inline code`
  {{< /accordionItem >}}

  {{< accordionItem title="Shortcode example" md=false >}}
  This item demonstrates shortcode rendering with <code>md=false</code>:
  
  {{< alert >}}This is an inline alert.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**例2:** `mode="collapse"`(同時に開けるのは1項目のみ)

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="First item" open=true */>}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Second item" md=false */>}}
  This item includes another shortcode:
  {{</* badge */>}}Tip{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="First item" open=true >}}
  This item uses Markdown with a short list:
  1. One
  2. Two
  3. Three
  {{< /accordionItem >}}

  {{< accordionItem title="Second item" md=false >}}
  This item includes another shortcode:
  {{< badge >}}Tip{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## 記事

`Article` は、1つの記事を Markdown ファイルに埋め込みます。埋め込むファイルへの `link` は、埋め込むファイルの `.RelPermalink` である必要があります。ショートコードは、親を参照している場合は何も表示しないことに注意してください。*注: Blowfish (/blowfish/ など) のようなサブフォルダでウェブサイトを実行している場合は、そのパスをリンクに含めてください。*

<!-- prettier-ignore-start -->
| パラメータ | 説明                                              |
| --------- | -------------------------------------------------------- |
| `link`    | **必須** ターゲット記事への `.RelPermalink`。 |
| `showSummary` | **オプション** のブール値で、記事の要約を表示するかどうかを示します。設定されていない場合は、サイトのデフォルト設定が使用されます。 |
| `compactSummary` | **オプション** のブール値で、要約をコンパクトモードで表示するかどうかを示します。デフォルトは false です。 |
<!-- prettier-ignore-end -->

**例:**

```md
{{</* article link="/ja/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/ja/docs/welcome/" showSummary=true compactSummary=true >}}

## ボタン

`button` は、主要なアクションを強調するために使用できる、スタイリッシュなボタンコンポーネントを出力します。リンクの URL、ターゲット、および関係を指定するために使用できる、3 つのオプション変数 `href`、`target`、`rel` があります。

**例:**

```md
{{</* button href="#ボタン" target="_self" */>}}
アクションを呼び出す
{{</* /button */>}}
```

{{< button href="#ボタン" target="_self" >}}
アクションを呼び出す
{{< /button >}}

**アイコンとバージョン表示の例:**

ダウンロードボタンには、ラベルの横にアイコンとバージョンバッジを表示できます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `icon` | **任意。** `assets/icons` のアイコン名（例: `download`、`apple`、`microsoft`）。 |
| `iconPosition` | **任意。** `left`（デフォルト）または `right`。 |
| `version` | **任意。** ラベルの後ろにバージョンバッジを表示します。`v1.2.0` のような固定値はそのまま表示されます。`latest` はビルド時に解決されます: `repo` の最新リリース、次に最新タグ、最後に [`release.version`]({{< ref "configuration#release" >}})。`version` を指定しない場合、バッジは表示されません。 |
| `repo` | `release.version` が設定されていない場合、**`version="latest"` に必須**。GitHub、Codeberg、またはその他の Forgejo/Gitea サーバー上のリポジトリ URL（例: `https://github.com/owner/name`）。 |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

## CTA ボタン

`cta` は、ドキュメント、ランディングページ、長文コンテンツ内で明確でアクセシブルなコールトゥアクションを表示するために使用します。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `url` | リンク先の URL。デフォルトは `#` です。 |
| `label` | ボタンのテキスト。デフォルトは `Learn more` です。 |
| `style` | `primary`(デフォルト)または `outline`。 |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Start building" */>}}
{{</* cta url="/docs/configuration/" label="Explore configuration" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Start building" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Explore configuration" style="outline" >}}

## 機能グリッド

表示用のマークアップを繰り返すことなく、洗練されたレスポンシブな機能紹介セクションを作成できます。`feature-grid` をコンテナとして使用し、各項目ごとに `feature` ショートコードを追加します。グリッドは大画面ではデフォルトで3列になり、4列に設定することもできます。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `columns` | 大画面での列数(オプション): `3`(デフォルト)または `4`。 |
| `icon` | 機能のアイコン名。デフォルトは `wand-magic-sparkles` です。 |
| `title` | 機能のタイトル。Markdown がサポートされています。 |
| `url` | 機能リンクのリンク先(オプション)。 |
| `label` | リンクのラベル。デフォルトは `Learn more` です。 |
<!-- prettier-ignore-end -->

**例:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" */>}}
Start from a thoughtful default, then adjust every meaningful detail.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" */>}}
Compose rich content with small, reusable building blocks.
{{</* /feature */>}}
{{</* feature icon="heart" title="Built for people" */>}}
Accessible defaults, responsive layouts, and dark mode included.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Make it yours" url="/docs/configuration/" >}}
Start from a thoughtful default, then adjust every meaningful detail.
{{< /feature >}}
{{< feature icon="file-lines" title="Publish faster" url="/docs/shortcodes/" label="Browse shortcodes" >}}
Compose rich content with small, reusable building blocks.
{{< /feature >}}
{{< feature icon="heart" title="Built for people" >}}
Accessible defaults, responsive layouts, and dark mode included.
{{< /feature >}}
{{< /feature-grid >}}

## リスト

`List` は、最近の記事のリストを表示します。このショートコードには、リストを制限するための制限値が必要です。さらに、記事をパラメータでフィルタリングするために、`where` と `value` をサポートしています。このショートコードは、その親ページを表示しませんが、制限値にはカウントされることに注意してください。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `limit` | **必須** 表示する最近の記事の数。 |
| `title` | オプションのリストのタイトル。デフォルトは `Recent` です。 |
| `cardView` | オプションのカードビュー。リストに対して有効化されます。デフォルトは `false` です。 |
| `where` | 記事のクエリに使用される変数。例: `Type` |
| `value`    | `where` で定義されたパラメータに一致する必要がある値。記事のクエリに使用されます。例: `where` == `Type` の場合、有効な値は `sample` です。 |

{{< alert >}}
`where` と `value` の値は、ショートコードのコードで次のクエリ `where .Site.RegularPages $where $value` で使用されます。使用可能なパラメータの詳細については、[Hugo ドキュメント](https://gohugo.io/methods/page/)を確認してください。
{{</ alert >}}

<!-- prettier-ignore-end -->

**例 #1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**例 #2:**

```md
{{</* list title="サンプル" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="サンプル" cardView=true limit=6 where="Type" value="sample">}}

## 統計

`stats` と `stat` を使用すると、簡潔で分かりやすい指標をレスポンシブなグリッドで表示できます。グリッドは大画面ではデフォルトで3列、`columns="4"` を指定すると4列になります。

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcodes" */>}}Compose pages without bespoke templates.{{</* /stat */>}}
{{</* stat value="100%" label="Portable" */>}}Keep your content in Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Required plugins" */>}}Start with Hugo and Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcodes" >}}Compose pages without bespoke templates.{{< /stat >}}
{{< stat value="100%" label="Portable" >}}Keep your content in Markdown.{{< /stat >}}
{{< stat value="0" label="Required plugins" >}}Start with Hugo and Blowfish.{{< /stat >}}
{{< /stats >}}

## ステップ

`steps` と `step` は、オンボーディング、プロセス、ロードマップ、チュートリアルに使用できます。

```md
{{</* steps */>}}
{{</* step number="1" title="Configure the theme" */>}}Choose a colour scheme and homepage layout.{{</* /step */>}}
{{</* step number="2" title="Write your content" */>}}Use standard Markdown and shortcodes.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configure the theme" >}}Choose a colour scheme and homepage layout.{{< /step >}}
{{< step number="2" title="Write your content" >}}Use standard Markdown and shortcodes.{{< /step >}}
{{< /steps >}}

## Tabs

`tabs` ショートコードは、特定の手順における異なるバリアントを提示する際によく使用される。例えば、VS Code を各種プラットフォームにインストールする方法を示す場合などに利用できる。

| パラメータ | 説明 |
| --- | --- |
| `group` | **オプション。** グループ名。同じグループ名のタブはすべて連動して切り替わります。 |
| `default` | **オプション。** 最初に開くタブのラベル。未設定の場合は最初のタブです。 |
| `label` | **必須。** タブに表示するテキスト。 |
| `icon` | **オプション。** ラベルの前に表示するアイコンの名前。 |
| `md` | **オプション。** 内容を Markdown として処理します（デフォルトは `true`）。内容がすでに HTML の場合は `md=false` を指定します。 |

**例**

````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Chocolatey を使用してインストール:

    ```pwsh
    choco install vscode.install
    ```

    または WinGet を使用してインストール

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{</* /tab */>}}

    {{</* tab label="macOS" */>}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{</* /tab */>}}

    {{</* tab label="Linux" */>}}
    [ドキュメント](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)を参照。
    {{</* /tab */>}}

{{</* /tabs */>}}
````

**出力**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Chocolatey を使用してインストール:

    ```pwsh
    choco install vscode.install
    ```

    または WinGet を使用してインストール

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{< /tab >}}

    {{< tab label="macOS" >}}
    ```bash
    brew install --cask visual-studio-codeqweqwe
    ```
    {{< /tab >}}

    {{< tab label="Linux" >}}
    [ドキュメント](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)を参照。
    {{< /tab >}}

{{< /tabs >}}

## タイムライン

`timeline` は、さまざまなユースケース (例: 職務経歴、プロジェクトの成果など) で使用できる視覚的なタイムラインを作成します。`timeline` ショートコードは、メインタイムライン内の各アイテムを定義するために `timelineItem` サブショートコードに依存しています。各アイテムには、次のプロパティを設定できます。

<!-- prettier-ignore-start -->
| パラメータ   | 説明                                  |
| ----------- | -------------------------------------------- |
| `md`        |  コンテンツを Markdown としてレンダリングする  (true/false) |
| `icon`      | タイムラインのビジュアルで使用するアイコン |
| `header`    | 各エントリのヘッダーー                        |
| `badge`     | 右上のバッジ内に配置するテキスト     |
| `subheader` | エントリのサブヘッダー                            |

<!-- prettier-ignore-end -->

**例:**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="ヘッダー" badge="バッジテスト" subheader="サブヘッダー" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus. 
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="もう1つの素晴らしいヘッダー" badge="日付 - 現在" subheader="素晴らしいサブヘッダー" */>}}
HTML コード付き
<ul>
  <li>コーヒー</li>
  <li>紅茶</li>
  <li>牛乳</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="ショートコード" badge="素晴らしい" */>}}
他のショートコード付き
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="もう1つの素晴らしいヘッダー"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="ヘッダー" badge="バッジテスト" subheader="サブヘッダー" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus. 
{{< /timelineItem >}}

{{< timelineItem icon="code" header="もう1つの素晴らしいヘッダー" badge="日付 - 現在" subheader="素晴らしいサブヘッダー">}}
HTML コード付き
<ul>
  <li>コーヒー</li>
  <li>紅茶</li>
  <li>牛乳</li>
</ul>
{{< /timelineItem >}}

{{< timelineItem icon="star" header="ショートコード" badge="素晴らしい" >}}
他のショートコード付き
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{< /timelineItem >}}
{{< timelineItem icon="code" header="もう1つの素晴らしいヘッダー">}}
{{< github repo="nunocoracao/blowfish" >}}
{{< /timelineItem >}}
{{< /timeline >}}
