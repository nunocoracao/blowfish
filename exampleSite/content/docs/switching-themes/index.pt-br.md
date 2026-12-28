---
title: "Migrar de outro tema"
weight: 25
draft: false
description: "Como as configurações do PaperMod, do Congo e do Stack se chamam no Blowfish."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["instalação", "documentação"]
---

Seu Markdown continua como está. O que muda é a configuração, algumas chaves do front matter e os shortcodes que vinham com o tema antigo.

1. Trabalhe em um branch, para que seu site publicado continue funcionando.
2. Tire do caminho as pastas `layouts/` e `assets/` antigas. Os arquivos que estão nelas substituem os do Blowfish.
3. Instale o Blowfish e comece com a configuração enxuta do [Início rápido]({{< ref "docs/quick-start" >}}).
4. Renomeie as configurações e o front matter conforme as tabelas abaixo.
5. Execute `hugo server`. O Hugo informa cada shortcode que não consegue encontrar, com o arquivo e a linha.

## Imagens

Os três temas definem a imagem principal de um artigo de maneiras diferentes. O Blowfish procura na pasta do artigo uma imagem cujo nome comece com `feature`. Para isso, o artigo precisa ter sua própria pasta, como `posts/hello/index.md`. Para apontar para uma imagem em outro lugar, use `featureimage` no front matter.

## Do PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Uma imagem chamada `feature*` ao lado do artigo, ou `featureimage` |
| `cover.caption` | `featureimagecaption`, exibida com `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, com `showEdit` ativado |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` e `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, com o texto em `content/_index.md` |
| `socialIcons` | `links` em `params.author` |
| `content/search.md` | Não é necessário. Defina `enableSearch` e mantenha `JSON` em `outputs.home` |
| `content/archives.md` | Não é necessário. Defina `list.groupByYear` |

No PaperMod, a maioria dessas opções é definida para todo o site em `params`. No Blowfish, as que tratam de artigos ficam em `params.article` e podem ser alteradas por página no front matter.

## Do Congo

O Blowfish começou a partir do Congo, então a maioria das configurações tem o mesmo nome, assim como a estrutura da pasta `config/_default`.

| Congo | Blowfish |
| --- | --- |
| Imagens chamadas `feature*`, `cover*` ou `thumbnail*` | Os mesmos nomes funcionam |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` ou `"hybrid"` | `header.layout = "basic"`. Telas pequenas recebem o botão de menu automaticamente |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` no arquivo de idioma |
| `plausibleAnalytics` | Adicione o script em `layouts/partials/extend-head.html` |
| `profile` (shortcode) | Nenhum. Use o layout de página inicial `profile` |

Os shortcodes `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` e `mermaid` existem nos dois temas.

## Do Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Uma imagem chamada `feature*` ao lado do artigo, ou `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | O shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), uma vez em qualquer lugar da página |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, com o código do seu provedor em `layouts/partials/comments.html` |
| `widgets` com `search` | `enableSearch` |
| `widgets` com `archives` | `list.groupByYear` |
| `widgets` com `categories` ou `tag-cloud` | Uma entrada de menu com `pageRef = "categories"` ou `"tags"` |
| `youtube` (shortcode) | O `youtube` do próprio Hugo ou `youtubeLite` |
| `quote` (shortcode) | Uma citação em Markdown |

O Blowfish não tem barra lateral com widgets.

## Conferir o resultado

- Os endereços vêm do seu conteúdo e da configuração `permalinks` do Hugo, não do tema. Mantenha essa configuração e os links antigos continuarão funcionando.
- Compare a lista de páginas em `/sitemap.xml` antes e depois.
- Abra um artigo com imagens, código e uma tabela nos modos claro e escuro.
