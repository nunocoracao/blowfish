---
title: "Receitas"
weight: 155
draft: false
description: "Configurações completas para tipos de site comuns, prontas a copiar."
featureimage: "images/v3/recipes.jpg"
slug: "recipes"
tags: ["configuração", "documentação"]
---

Cada receita indica apenas o que difere das predefinições. As definições ficam em `config/_default/params.toml`. Se todo o seu site estiver configurado num único `hugo.toml`, coloque `params.` antes do nome de cada tabela, por exemplo `[params.homepage]`.

## Blogue com primeira página

Um cabeçalho editorial, um artigo principal grande e os restantes em cartões.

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

Páginas pela ordem que definir, um índice e uma ligação para editar cada página.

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

Atribua a cada página um `weight` e uma `description` no front matter. As ligações para a página anterior e a seguinte respeitam a mesma ordem.

## Portefólio

Projetos em cartões. Um projeto alojado noutro local liga diretamente ao respetivo site.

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
description: "Uma aplicação de receitas para fruta ácida."
externalUrl: "https://example.com/lemonade"
showReadingTime: false
build:
  render: "never"
  list: "local"
```

## Página de fotografias

Uma página que ocupa toda a largura, com uma galeria de todas as imagens da sua pasta `photos`.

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

Uma única lista com todas as notas, por mais funda que esteja a pasta. Coloque isto no front matter de `content/notes/_index.md`:

```yaml
title: "Notas"
includeSubsections: true
cascade:
  showDescription: true
```

## Comentários com o giscus

Crie a configuração em [giscus.app](https://giscus.app) e cole o script que lhe for fornecido em `layouts/partials/comments.html`:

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
