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
  {{</* accordionItem title="Markdown の例" icon="code" open=true */>}}
  この項目は Markdown の表示例です:
  - **太字**
  - リスト
  - `インラインコード`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="ショートコードの例" md=false */>}}
  この項目は <code>md=false</code> を使ったショートコードの表示例です:
  
  {{</* alert */>}}これはインラインのアラートです。{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Markdown の例" icon="code" open=true >}}
  この項目は Markdown の表示例です:
  - **太字**
  - リスト
  - `インラインコード`
  {{< /accordionItem >}}

  {{< accordionItem title="ショートコードの例" md=false >}}
  この項目は <code>md=false</code> を使ったショートコードの表示例です:
  
  {{< alert >}}これはインラインのアラートです。{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**例2:** `mode="collapse"`(同時に開けるのは1項目のみ)

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="最初の項目" open=true */>}}
  この項目は Markdown の短いリストを使っています:
  1. いち
  2. に
  3. さん
  {{</* /accordionItem */>}}

  {{</* accordionItem title="2 番目の項目" md=false */>}}
  この項目には別のショートコードが含まれています:
  {{</* badge */>}}ヒント{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="最初の項目" open=true >}}
  この項目は Markdown の短いリストを使っています:
  1. いち
  2. に
  3. さん
  {{< /accordionItem >}}

  {{< accordionItem title="2 番目の項目" md=false >}}
  この項目には別のショートコードが含まれています:
  {{< badge >}}ヒント{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## 記事

`Article` は、1つの記事を Markdown ファイルに埋め込みます。埋め込むファイルへの `link` は、埋め込むファイルの `.RelPermalink` である必要があります。ショートコードは、親を参照している場合は何も表示しないことに注意してください。_注: ウェブサイトをサブフォルダ（/blowfish/ など）で運用している場合、そのパスはリンクから省略できます。_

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

`button` は、主要なアクションを強調するために使用できる、スタイリッシュなボタンコンポーネントを出力します。オプションの変数は `pageRef`、`href`、`target`、`rel` の 4 つです。`pageRef` は現在のページのコンテキストを使ってサイト内のページ参照を解決し、テーマのナビゲーションメニューと同じように、言語と末尾のスラッシュを考慮した URL を生成します。`href` には任意の URL またはパスを指定できます。両方を指定した場合は `pageRef` が優先されます。

**例:**

```md
{{</* button href="#ボタン" target="_self" */>}}
アクションを呼び出す
{{</* /button */>}}
```

{{< button href="#ボタン" target="_self" >}}
アクションを呼び出す
{{< /button >}}

**`pageRef` を使った例:**

```md
{{</* button pageRef="docs/getting-started" */>}}
はじめる
{{</* /button */>}}
```

{{< button pageRef="docs/getting-started" >}}
はじめる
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
ダウンロード
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
ダウンロード
{{< /button >}}

## CTA ボタン

`cta` は、ドキュメント、ランディングページ、長文コンテンツ内で明確でアクセシブルなコールトゥアクションを表示するために使用します。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `url` | リンク先の URL。デフォルトは `#` です。 |
| `label` | ボタンのテキスト。デフォルトは、サイトの言語での `Learn more`（日本語では「詳しく見る」）です。 |
| `style` | `primary`(デフォルト)または `outline`。 |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="作り始める" */>}}
{{</* cta url="/docs/configuration/" label="設定を見る" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="作り始める" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="設定を見る" style="outline" >}}

## 機能グリッド

表示用のマークアップを繰り返すことなく、洗練されたレスポンシブな機能紹介セクションを作成できます。`feature-grid` をコンテナとして使用し、各項目ごとに `feature` ショートコードを追加します。グリッドはデフォルトで最大3列で、1〜5列を指定できます。周囲のスペースが狭い場合は列数が減ります。

<!-- prettier-ignore-start -->
| パラメータ | 説明 |
| --- | --- |
| `columns` | 最大列数(オプション): `1`、`2`、`3`(デフォルト)、`4`、`5`。それ以外の値ではデフォルトの `3` が使用されます。 |
| `icon` | 機能のアイコン名。デフォルトは `wand-magic-sparkles` です。 |
| `title` | 機能のタイトル。Markdown がサポートされています。 |
| `url` | 機能リンクのリンク先(オプション)。 |
| `label` | リンクのラベル。デフォルトは、サイトの言語での `Learn more`（日本語では「詳しく見る」）です。 |
<!-- prettier-ignore-end -->

**例:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="自分好みに" url="/docs/configuration/" */>}}
よく考えられたデフォルトから始めて、必要な部分を細かく調整できます。
{{</* /feature */>}}
{{</* feature icon="file-lines" title="より速く公開" url="/docs/shortcodes/" label="ショートコードを見る" */>}}
再利用できる小さな部品で、豊かなコンテンツを組み立てられます。
{{</* /feature */>}}
{{</* feature icon="heart" title="人のための設計" */>}}
アクセシブルなデフォルト設定、レスポンシブなレイアウト、ダークモードを備えています。
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="自分好みに" url="/docs/configuration/" >}}
よく考えられたデフォルトから始めて、必要な部分を細かく調整できます。
{{< /feature >}}
{{< feature icon="file-lines" title="より速く公開" url="/docs/shortcodes/" label="ショートコードを見る" >}}
再利用できる小さな部品で、豊かなコンテンツを組み立てられます。
{{< /feature >}}
{{< feature icon="heart" title="人のための設計" >}}
アクセシブルなデフォルト設定、レスポンシブなレイアウト、ダークモードを備えています。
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

`stats` と `stat` を使用すると、簡潔で分かりやすい指標をレスポンシブなグリッドで表示できます。グリッドは周囲のスペースに応じて最大3列、`columns="4"` を指定すると最大4列になります。

```md
{{</* stats */>}}
{{</* stat value="40+" label="ショートコード" */>}}専用のテンプレートなしでページを組み立てられます。{{</* /stat */>}}
{{</* stat value="100%" label="ポータブル" */>}}コンテンツは Markdown のまま保てます。{{</* /stat */>}}
{{</* stat value="0" label="必須プラグイン" */>}}Hugo と Blowfish だけで始められます。{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="ショートコード" >}}専用のテンプレートなしでページを組み立てられます。{{< /stat >}}
{{< stat value="100%" label="ポータブル" >}}コンテンツは Markdown のまま保てます。{{< /stat >}}
{{< stat value="0" label="必須プラグイン" >}}Hugo と Blowfish だけで始められます。{{< /stat >}}
{{< /stats >}}

## ステップ

`steps` と `step` は、オンボーディング、プロセス、ロードマップ、チュートリアルに使用できます。

```md
{{</* steps */>}}
{{</* step number="1" title="テーマを設定する" */>}}カラースキームとトップページのレイアウトを選びます。{{</* /step */>}}
{{</* step number="2" title="コンテンツを書く" */>}}標準の Markdown とショートコードを使います。{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="テーマを設定する" >}}カラースキームとトップページのレイアウトを選びます。{{< /step >}}
{{< step number="2" title="コンテンツを書く" >}}標準の Markdown とショートコードを使います。{{< /step >}}
{{< /steps >}}

## Tabs

`tabs` ショートコードは、特定の手順における異なるバリアントを提示する際によく使用されます。例えば、VS Code を各種プラットフォームにインストールする方法を示す場合などに利用できます。

| パラメータ | 説明 |
| --- | --- |
| `group` | **オプション。** グループ名。同じグループ名のタブはすべて連動して切り替わります。 |
| `default` | **オプション。** 最初に開くタブのラベル。未設定の場合は最初のタブです。 |
| `label` | **必須。** タブに表示するテキスト。 |
| `icon` | **オプション。** ラベルの前に表示するアイコンの名前。 |
| `md` | **オプション。** 内容を Markdown として処理します（デフォルトは `true`）。内容がすでに HTML の場合は `md=false` を指定します。 |

**例1: 基本的な使い方**

`````md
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
    {{</* alert */>}}[ドキュメント](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)を参照。{{</* /alert */>}}
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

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
    brew install --cask visual-studio-code
    ```
    {{< /tab >}}

    {{< tab label="Linux" >}}
    {{< alert >}}[ドキュメント](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux)を参照。{{< /alert >}}
    {{< /tab >}}

{{< /tabs >}}

入れ子のショートコードは、デフォルトの Markdown 処理のまま使えます。例えば、タブの中にアコーディオンを置いても、生成された HTML がもう一度 Markdown として処理されることはありません。

`````md
{{</* tabs */>}}
{{</* tab label="詳細" */>}}
{{</* accordion mode="open" */>}}
{{</* accordionItem title="何が含まれていますか？" */>}}
- レスポンシブな動作
- アクセシブルなマークアップ
{{</* /accordionItem */>}}
{{</* /accordion */>}}
{{</* /tab */>}}
{{</* /tabs */>}}
`````

{{< tabs >}}
{{< tab label="詳細" >}}
{{< accordion mode="open" >}}
{{< accordionItem title="何が含まれていますか？" >}}
- レスポンシブな動作
- アクセシブルなマークアップ
{{< /accordionItem >}}
{{< /accordion >}}
{{< /tab >}}
{{< /tabs >}}

**例2: グループ、デフォルト、アイコンの指定**

`````md
{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    console.log("Hello");
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    print("Hello")
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    fmt.Println("Hello")
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}

{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    def add(a, b): return a + b
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}
`````

**出力**

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    console.log("Hello");
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    print("Hello")
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    fmt.Println("Hello")
    ```
    {{< /tab >}}
{{< /tabs >}}

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    def add(a, b): return a + b
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{< /tab >}}
{{< /tabs >}}

この例では、両方のタブグループが同じ `group="lang"` パラメータを共有しているため、どのタブをクリックしても両方のグループが連動して切り替わります。`default="Python"` パラメータにより最初に Python のタブが開き、`icon="code"` は各ラベルの前にアイコンを追加します。

## タイムライン

`timeline` は、さまざまなユースケース (例: 職務経歴、プロジェクトの成果など) で使用できる視覚的なタイムラインを作成します。`timeline` ショートコードは、メインタイムライン内の各アイテムを定義するために `timelineItem` サブショートコードに依存しています。各アイテムには、次のプロパティを設定できます。

<!-- prettier-ignore-start -->
| パラメータ   | 説明                                  |
| ----------- | -------------------------------------------- |
| `md`        |  コンテンツを Markdown としてレンダリングする  (true/false) |
| `icon`      | タイムラインのビジュアルで使用するアイコン |
| `header`    | 各エントリのヘッダー                        |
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
