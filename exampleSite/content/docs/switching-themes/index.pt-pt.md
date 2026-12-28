---
title: "Mudar de outro tema"
weight: 25
draft: false
description: "Como se chamam no Blowfish as definições do PaperMod, do Congo e do Stack."
featureimage: "images/v3/switching-themes.jpg"
slug: "switching-themes"
tags: ["instalação", "documentação"]
---

O seu Markdown fica como está. O que muda é a configuração, algumas chaves do front matter e os shortcodes que vinham com o tema antigo.

1. Trabalhe num branch, para que o site publicado continue a funcionar.
2. Retire as pastas `layouts/` e `assets/` antigas. Os ficheiros que lá estiverem substituem os do Blowfish.
3. Instale o Blowfish e parta da pequena configuração do [Início rápido]({{< ref "docs/quick-start" >}}).
4. Mude os nomes das definições e do front matter como indicado abaixo.
5. Execute `hugo server`. O Hugo indica cada shortcode que não encontra, com o ficheiro e a linha.

## Imagens

Os três temas definem a imagem principal de um artigo de formas diferentes. O Blowfish procura na pasta do artigo uma imagem cujo nome comece por `feature`. Para isso, o artigo tem de estar numa pasta própria, como `posts/hello/index.md`. Para indicar uma imagem noutro local, utilize `featureimage` no front matter.

## A partir do PaperMod

| PaperMod | Blowfish |
| --- | --- |
| `cover.image` | Uma imagem com o nome `feature*` junto ao artigo, ou `featureimage` |
| `cover.caption` | `featureimagecaption`, apresentada com `heroStyle: "big"` |
| `cover.hiddenInSingle` | `showHero: false` |
| `ShowToc` | `showTableOfContents` |
| `ShowReadingTime`, `ShowWordCount` | `showReadingTime`, `showWordCount` |
| `ShowPostNavLinks` | `showPagination` |
| `ShowBreadCrumbs` | `showBreadcrumbs` |
| `ShareButtons` | `sharingLinks` |
| `ShowCodeCopyButtons` | `enableCodeCopy` |
| `editPost.URL`, `editPost.appendFilePath` | `editURL`, `editAppendPath`, com `showEdit` ativo |
| `searchHidden` | `excludeFromSearch` |
| `defaultTheme` | `defaultAppearance` e `autoSwitchAppearance` |
| `profileMode` | `homepage.layout = "profile"` |
| `homeInfoParams` | `homepage.layout = "page"`, com o texto em `content/_index.md` |
| `socialIcons` | `links` em `params.author` |
| `content/search.md` | Não é necessário. Defina `enableSearch` e mantenha `JSON` em `outputs.home` |
| `content/archives.md` | Não é necessário. Defina `list.groupByYear` |

No PaperMod, a maioria destas definições aplica-se a todo o site, em `params`. No Blowfish, as que dizem respeito aos artigos ficam em `params.article` e podem ser alteradas em cada página no front matter.

## A partir do Congo

O Blowfish nasceu do Congo, pelo que a maioria das definições tem o mesmo nome e a pasta `config/_default` está organizada da mesma forma.

| Congo | Blowfish |
| --- | --- |
| Imagens com o nome `feature*`, `cover*` ou `thumbnail*` | Funcionam os mesmos nomes |
| `enableImageWebp` | `enableWebP` |
| `header.layout = "hamburger"` ou `"hybrid"` | `header.layout = "basic"`. Os ecrãs pequenos mostram o botão de menu automaticamente |
| `homepage.recentLimit` | `homepage.showRecentItems` |
| `header.logo` | `logo` no ficheiro de idioma |
| `plausibleAnalytics` | Adicione o script em `layouts/partials/extend-head.html` |
| `profile` (shortcode) | Nenhum. Utilize o layout de página inicial `profile` |

Os shortcodes `alert`, `badge`, `button`, `chart`, `figure`, `gist`, `icon`, `katex`, `lead` e `mermaid` existem em ambos os temas.

## A partir do Stack

| Stack | Blowfish |
| --- | --- |
| `image` | Uma imagem com o nome `feature*` junto ao artigo, ou `featureimage` |
| `toc` | `showTableOfContents` |
| `math` | O shortcode [`katex`]({{< ref "docs/shortcodes-code#katex" >}}), uma vez em qualquer ponto da página |
| `readingTime` | `showReadingTime` |
| `comments` | `showComments`, com o código do seu fornecedor em `layouts/partials/comments.html` |
| `widgets` com `search` | `enableSearch` |
| `widgets` com `archives` | `list.groupByYear` |
| `widgets` com `categories` ou `tag-cloud` | Uma entrada de menu com `pageRef = "categories"` ou `"tags"` |
| `youtube` (shortcode) | O `youtube` do próprio Hugo, ou `youtubeLite` |
| `quote` (shortcode) | Uma citação em Markdown |

O Blowfish não tem barra lateral com widgets.

## Verificar o resultado

- Os endereços vêm do seu conteúdo e da definição `permalinks` do Hugo, não do tema. Mantenha essa definição e as ligações antigas continuam a funcionar.
- Compare a lista de páginas em `/sitemap.xml` antes e depois.
- Abra um artigo com imagens, código e uma tabela, tanto no modo claro como no escuro.
