---
title: "Blowfish 3.16: páginas mais rápidas, novos layouts e uma documentação para começar"
description: "O Blowfish 3.16 entrega imagens WebP responsivas, organiza todos os layouts, adiciona uma página inicial editorial, listas de revista, notas laterais e cards de link, renova a galeria e o carrossel e traz um início rápido de cinco minutos."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.16 chegou e é a maior atualização desde a versão 3. As páginas com imagens grandes carregam muito mais rápido, todos os layouts foram organizados, há novos layouts e shortcodes para experimentar, e a documentação agora começa com um guia de cinco minutos. Nenhuma opção ou template foi removido.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Páginas mais rápidas

As imagens eram o que mais deixava o Blowfish lento. As imagens de destaque, os cards, os fundos, os avatares e as imagens dos seus artigos agora são convertidos para WebP e oferecidos em vários tamanhos, então um celular não baixa mais uma imagem feita para uma tela de computador. As páginas também reservam espaço para elas, para que o texto não pule durante o carregamento.

Você não precisa mudar nada: o Hugo cria as imagens quando gera o seu site. Estas são as pontuações de performance móvel do Lighthouse e o tempo até o maior elemento ficar visível (LCP):

| Página | Pontuação | LCP | Download |
| --- | --- | --- | --- |
| Documentação, início | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Documentação, Primeiros Passos | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Blog pequeno, início | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Blog pequeno, artigo | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

A documentação usa imagens PNG grandes, por isso foi a que mais ganhou. O blog pequeno já era rápido, e a página inicial dele agora baixa um terço dos dados.

Cada valor é a mediana de três execuções do Lighthouse 13.2 no mesmo computador, com analytics e Firebase bloqueados nas duas versões. O blog pequeno tem seis artigos, com fotos de até 24 megapixels. As suas pontuações dependem das suas imagens, da sua hospedagem e dos scripts de terceiros que você adicionar.

O primeiro build demora mais, porque o Hugo tem mais imagens para criar. Para manter os formatos originais, defina `enableWebP = false` em `params.toml`.

## Todos os layouts, organizados

As páginas iniciais, as listas e os artigos foram se distanciando ao longo dos anos: larguras, espaços e formatos de imagem diferentes. Agora eles seguem um único sistema. Seu site continua reconhecível, mas as bordas estão alinhadas, os cards têm as mesmas proporções e os artigos sem sumário ficam centralizados.

Você também pode definir a largura do texto com `article.contentWidth` e escolher como as miniaturas e as imagens de destaque são cortadas. O [guia de miniaturas]({{< ref "docs/thumbnails" >}}) mostra como.

## Novos layouts para experimentar

- **Página inicial editorial:** um cabeçalho com seu logo, um título grande e uma descrição curta, com seus artigos logo abaixo. Defina `homepage.layout = "editorial"`.
- **Listas de revista:** um artigo principal em destaque seguido de uma grade de cards. Defina `magazineView = true` para a página inicial, as listas ou os termos.
- **Seções aninhadas:** `list.includeSubsections = true` lista os artigos de todas as pastas de uma seção, dos mais recentes para os mais antigos.
- **Páginas de tags mais ricas:** `taxonomy.showArticles = true` mostra os últimos artigos de cada tag.
- **Descrições nos cards:** `list.showDescription = true` mostra a descrição de um artigo em vez do resumo.

Os detalhes estão na [documentação dos layouts da página inicial]({{< ref "docs/homepage-layout" >}}).

## Galeria e carrossel, renovados

O carrossel agora acompanha o seu dedo, funciona com as setas do teclado e para quando alguém assume o controle ou prefere menos movimento. A galeria consegue mostrar uma pasta inteira de imagens em uma linha, com legendas:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

As galerias e os carrosséis que você já tem continuam funcionando. Veja os [shortcodes de imagens e vídeo]({{< ref "docs/shortcodes-media" >}}).

## Notas laterais e cards de link

O novo shortcode `sidenote` coloca uma nota atrás de um pequeno botão{{< sidenote >}}Como esta. Funciona sem JavaScript.{{< /sidenote >}} no texto. Ao imprimir a página, a nota aparece entre parênteses.

O `linkCard` mostra outra página como card de prévia. O título, a descrição e a imagem são obtidos quando o seu site é gerado, então seus leitores não carregam nada do outro site:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagramas em Markdown simples

Um bloco de código `mermaid` agora aparece como diagrama, assim como no GitHub. O shortcode `mermaid` continua funcionando.

## Busca para sites grandes

O Fuse.js continua sendo a busca padrão. Se o seu site for grande, agora você pode usar a busca do próprio Hugo na mesma janela: ela carrega o índice em partes pequenas, em vez de tudo de uma vez. Ela precisa do Hugo 0.173 ou posterior e ainda é experimental no Hugo. A [documentação de configuração (em inglês)]({{< ref path="docs/configuration#theme-parameters" lang="en" >}}) explica como ativá-la.

## Analytics que espera o consentimento

Com `requireConsent = true`, o Blowfish segura o analytics e o Firebase até o leitor aceitar. Nenhum banner está incluído: conecte o que você preferir, como mostra a [documentação dos partials]({{< ref "docs/partials#pedir-consentimento" >}}).

## Documentação para começar

- O [início rápido]({{< ref "docs/quick-start" >}}) leva você do zero ao primeiro artigo em cinco minutos.
- As [receitas (em inglês)]({{< ref path="docs/recipes" lang="en" >}}) são configurações completas para copiar: um blog, documentação, um portfólio, uma página de fotos e mais.
- O [guia para trocar de tema (em inglês)]({{< ref path="docs/switching-themes" lang="en" >}}) ajuda você a vir do PaperMod, do Congo ou do Stack.
- A página de shortcodes era muito longa e agora são cinco. Os links antigos continuam funcionando.
- A [página de usuários]({{< ref "users" >}}) pode ser filtrada por tipo de site, e você adiciona o seu com um formulário curto em vez de um pull request.

## Correções menores

- Várias cores têm melhor contraste, e os leitores de tela agora dizem o que significam os ícones, as visualizações e as curtidas.
- Os menus e os cabeçalhos fixos não deixam mais a página aparecer por trás.
- Os artigos relacionados mostram três itens quando você não define um limite.
- Os artigos sem data não mostram mais o dia 1º de janeiro do ano 1.
- As páginas com uma imagem `feature.*` a usam nas prévias de links.

## O que verificar depois de atualizar

- Os blocos de código `mermaid` que apareciam como código agora são diagramas.
- Se você tem CSS próprio para larguras, espaços ou tamanhos de imagem, veja sua página inicial, uma lista e um artigo.

O Blowfish agora precisa do Hugo 0.169.0 ou posterior e não avisa mais sobre versões do Hugo mais novas que o tema.

## Como atualizar

Se você instalou o Blowfish como módulo do Hugo:

```shell
hugo mod get -u
```

Se você o instalou como submódulo do Git:

```shell
git submodule update --remote --merge
```

Vem do Blowfish 2? Siga primeiro o [guia de atualização]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Obrigado

Muitos destes recursos começaram como ideias de vocês. Obrigado a [chris-gillatt](https://github.com/chris-gillatt) (página inicial editorial e descrições nos cards), [stilicho2011](https://github.com/stilicho2011) (seções aninhadas), [ferstar](https://github.com/ferstar) (blocos de código Mermaid), [hyamanieu](https://github.com/hyamanieu) (notas laterais), [juanbretti](https://github.com/juanbretti) (cards de link) e [GabrielClmcn](https://github.com/GabrielClmcn) (consentimento), e a todos que relataram problemas.
