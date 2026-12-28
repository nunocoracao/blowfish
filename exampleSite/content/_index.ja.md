---
title: "まぎれもなく自分らしいサイトを。"
description: "ブログ、ドキュメント、ポートフォリオなどに使える、モダンで柔軟な Hugo テーマ。"
lastmod: 2026-12-28
heroLead: "Blowfish は高速なページ、表現力豊かなレイアウト、行き届いたデフォルト設定、実用的なコンテンツ部品を提供します。あなたは伝えたいことに集中するだけです。"
heroButtons:
  - label: "はじめる"
    url: "/ja/docs/installation/"
  - label: "ドキュメントを見る"
    url: "/ja/docs/"
    style: "outline"
  - label: "GitHub でスターする"
    url: "https://github.com/nunocoracao/blowfish"
    style: "outline"
    github: "nunocoracao/blowfish"
heroImage: "images/v3/welcome.png"
---

{{< stats columns="4" >}}
{{< stat value="98" label="Lighthouse パフォーマンス" >}}ローカルテストでの、このページのモバイルスコアの中央値です。WebP への自動変換により、75 から向上しました。<a class="underline" href="/ja/blog/202612-blowfish-v3-16/">数値を見る</a>{{< /stat >}}
{{< stat value="7" label="トップページのレイアウト" >}}作りたいサイトに合った構成を選べます。{{< /stat >}}
{{< stat value="40+" label="ショートコード" >}}独自テンプレートを管理せずに、表現力豊かなコンテンツを作成できます。{{< /stat >}}
{{< stat value="100%" label="あなたのコンテンツ" >}}ポータブルな Markdown、おなじみの Hugo 設定、ロックインなし。{{< /stat >}}
{{< /stats >}}

{{< feature-grid columns="4" >}}
{{< feature icon="list-check" title="自分好みに" url="/ja/docs/configuration/" >}}
レイアウト、配色、タイポグラフィ、コンテンツ制御の一貫したシステム。
{{< /feature >}}
{{< feature icon="code" title="より速く作る" url="/ja/docs/shortcodes/" label="ショートコードを見る" >}}
豊かなストーリーと明快なドキュメントのための便利なコンポーネント。
{{< /feature >}}
{{< feature icon="heart" title="オープンに開発" url="/ja/users/" >}}
実際のサイト、コミュニティの貢献、実運用に耐えるパターンを探索できます。
{{< /feature >}}
{{< feature icon="wand-magic-sparkles" title="AI エージェント対応" url="/ja/docs/installation/#エージェントスキル" label="スキルをインストール" >}}
Blowfish には、Claude Code などのコーディングエージェントにテーマのインストール・設定・活用方法を教えるエージェントスキルが付属しています。
{{< /feature >}}
{{< /feature-grid >}}

{{< alert >}}
**はじめての方へ:** [クイックスタート]({{< ref "docs/quick-start" >}})は 5 分で終わります。`npx blowfish-tools new <site>` で新しいサイトを始めるか、[既存サイトをアップグレード]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}})してください。新機能は[リリースノート](https://github.com/nunocoracao/blowfish/releases/latest)をご覧ください。

**コーディングエージェントを使っていますか？** Claude Code では `/plugin marketplace add nunocoracao/blowfish` を実行し、次に `/plugin install blowfish@blowfish` を実行します。プロジェクトスキルを読み取る別のエージェントでは、[`blowfish` スキルフォルダ](https://github.com/nunocoracao/blowfish/tree/main/.claude/skills/blowfish)をサイトの `.claude/skills/blowfish/` にコピーしてください。
{{< /alert >}}
