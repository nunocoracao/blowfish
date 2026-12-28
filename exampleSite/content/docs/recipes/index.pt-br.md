---
title: "Receitas"
weight: 155
draft: false
description: "Configurações completas para tipos comuns de sites, prontas para copiar."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["configuração", "documentação"]
---

Cada receita lista apenas o que difere dos padrões. As configurações vão em `config/_default/params.toml`. Se todo o seu site é configurado em um único `hugo.toml`, coloque `params.` antes do nome de cada tabela, por exemplo `[params.homepage]`.

## Blog com página de capa

Um cabeçalho, um artigo principal grande e o restante em cartões.

```toml
mainSections = ["posts"]

[homepage]
  layout = "editorial"
  showRecent = true
  showRecentTitle = false
  showRecentItems = 7
  magazineView = true
  showMoreLink = true
  showMoreLinkDest = "/posts/"

[list]
  magazineView = true

[taxonomy]
  showArticles = true
  orderByCount = true
```

## Documentação

Páginas na ordem que você definir, um índice e um link para editar cada página.

```toml
[header]
  layout = "fixed"

[article]
  showDate = false
  showAuthor = false
  showTableOfContents = true
  showBreadcrumbs = true
  showEdit = true
  editURL = "https://github.com/you/your-site/edit/main/content"

[list]
  orderByWeight = true
  groupByYear = false
  showDescription = true
```

Dê a cada página um `weight` e uma `description` no front matter. Os links de anterior e próximo seguem a mesma ordem.

## Portfólio

Projetos em cartões. Um projeto hospedado em outro lugar leva direto ao site dele.

```toml
mainSections = ["projects"]

[homepage]
  layout = "profile"
  showRecent = true
  cardView = true

[list]
  cardView = true
  groupByYear = false
  showDescription = true
```

```yaml
# content/projects/lemonade/index.md
title: "Limonada"
description: "Um app de receitas para frutas azedas."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Página de fotos

Uma página que usa toda a largura, com uma galeria de todas as imagens da pasta `photos`.

```md
---
title: "Islândia"
date: 2026-06-01
contentWidth: "full"
showTableOfContents: false
---

{{</* gallery images="photos/*" columns="3" /*/>}}
```

## Notas em pastas aninhadas

Uma única lista com todas as notas, por mais profunda que seja a pasta. Coloque isto no front matter de `content/notes/_index.md`:

```yaml
title: "Notas"
includeSubsections: true
cascade:
  showDescription: true
```

## Comentários com giscus

Crie as configurações em [giscus.app](https://giscus.app) e cole o script gerado em `layouts/partials/comments.html`:

```html
<script
  src="https://giscus.app/client.js"
  data-repo="you/your-site"
  data-repo-id="..."
  data-category="Comments"
  data-category-id="..."
  data-mapping="pathname"
  data-theme="preferred_color_scheme"
  crossorigin="anonymous"
  async></script>
```

```toml
[article]
  showComments = true
```

Defina `showComments: false` no front matter das páginas que não devem ter comentários.
