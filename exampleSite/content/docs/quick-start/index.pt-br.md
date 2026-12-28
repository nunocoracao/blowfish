---
title: "Início rápido"
weight: 15
draft: false
description: "Do zero a um site no ar em cinco minutos."
featureimage: "images/v3/installation.png"
slug: "quick-start"
tags: ["installation", "docs"]
---

Você precisa do [Git](https://git-scm.com/) e do [Hugo](https://gohugo.io/installation/) 0.169.0 ou mais recente. Prefere uma configuração guiada? Execute `npx blowfish-tools new mysite` e responda às perguntas.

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
locale = "pt-BR"
title = "Meu site"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: o índice de busca

[params]
  colorScheme = "ocean"

[params.author]
  name = "Seu nome"
  headline = "Uma frase sobre você"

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

Abra o endereço mostrado pelo Hugo. Para dar uma imagem ao artigo, salve-a ao lado do `index.md` com um nome que comece com `feature`, como `feature.jpg`.

## Próximos passos

Todas as configurações funcionam neste único arquivo, porque o tema fornece os valores padrão. Sites maiores costumam [dividir a configuração em vários arquivos]({{< ref "docs/installation" >}}).

- Escolha um [layout de página inicial]({{< ref "docs/homepage-layout" >}}).
- Procure uma opção em [Configuração]({{< ref "docs/configuration" >}}).
- Enriqueça o conteúdo com [shortcodes]({{< ref "docs/shortcodes" >}}).
- Publique o site com [Hospedagem e implantação]({{< ref "docs/hosting-deployment" >}}).
