---
title: "Início rápido"
weight: 15
draft: false
description: "Do zero a um site a funcionar em cinco minutos."
featureimage: "images/v3/quick-start.jpg"
slug: "quick-start"
tags: ["instalação", "documentação"]
---

Precisa do [Git](https://git-scm.com/) e do [Hugo](https://gohugo.io/installation/) 0.169.0 ou mais recente. Prefere uma configuração guiada? Execute `npx blowfish-tools new mysite` e responda às perguntas.

## Criar o site

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Configurar

Substitua todo o conteúdo de `hugo.toml` por isto:

```toml
baseURL = "https://example.com/"
locale = "pt-PT"
title = "O meu site"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: o índice de pesquisa

[params]
  colorScheme = "ocean"

[params.author]
  name = "O seu nome"
  headline = "Uma frase sobre si"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Artigos"
  pageRef = "posts"
```

## Escrever um artigo

```shell
hugo new content posts/hello/index.md
```

Adicione algumas linhas de texto a `content/posts/hello/index.md` e inicie o servidor. A opção `-D` inclui os rascunhos.

```shell
hugo server -D
```

Abra o endereço indicado pelo Hugo. Para dar uma imagem ao artigo, guarde-a ao lado do `index.md` com um nome que comece por `feature`, como `feature.jpg`.

## Próximos passos

Todas as definições funcionam neste único ficheiro, porque o tema fornece os valores predefinidos. Os sites maiores costumam [dividir a configuração por vários ficheiros]({{< ref "docs/installation" >}}).

- Escolha um [layout de página inicial]({{< ref "docs/homepage-layout" >}}).
- Procure uma opção em [Configuração]({{< ref "docs/configuration" >}}).
- Enriqueça o conteúdo com [shortcodes]({{< ref "docs/shortcodes" >}}).
- Publique o site com [Alojamento e implementação]({{< ref "docs/hosting-deployment" >}}).
