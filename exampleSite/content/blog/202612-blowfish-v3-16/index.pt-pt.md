---
title: "Blowfish 3.16: páginas mais rápidas, novos layouts e uma documentação para começar"
description: "O Blowfish 3.16 serve imagens WebP adaptáveis, arruma todos os layouts, acrescenta uma página inicial editorial, listas de revista, notas laterais e cartões de ligação, renova a galeria e o carrossel e traz um início rápido de cinco minutos."
date: 2026-12-28T12:00:00Z
tags: ["blowfish", "hugo", "release", "performance"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.16 já está disponível e é a maior atualização desde a versão 3. As páginas com imagens grandes carregam muito mais depressa, todos os layouts foram arrumados, há novos layouts e shortcodes para experimentar, e a documentação começa agora com um guia de cinco minutos. Nenhuma opção ou template foi removido.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.16.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Páginas mais rápidas

As imagens eram o que mais atrasava o Blowfish. As imagens de destaque, os cartões, os fundos, os avatares e as imagens dos seus artigos são agora convertidos para WebP e disponibilizados em vários tamanhos, pelo que um telemóvel já não descarrega uma imagem feita para um ecrã de computador. As páginas também reservam espaço para elas, para que o texto não salte durante o carregamento.

Não precisa de mudar nada: o Hugo cria as imagens quando compila o seu site. Estas são as pontuações de desempenho móvel do Lighthouse e o tempo até o maior elemento ficar visível (LCP):

| Página | Pontuação | LCP | Transferência |
| --- | --- | --- | --- |
| Documentação, início | 75 → 98 | 12,9 s → 2,3 s | 2,2 MB → 190 KB |
| Documentação, Primeiros Passos | 75 → 98 | 9,8 s → 2,3 s | 1,6 MB → 167 KB |
| Blogue pequeno, início | 100 → 100 | 1,7 s → 1,7 s | 1,4 MB → 472 KB |
| Blogue pequeno, artigo | 99 → 100 | 1,8 s → 1,4 s | 115 KB → 71 KB |

A documentação usa imagens PNG grandes, por isso foi a que mais ganhou. O blogue pequeno já era rápido, e a sua página inicial descarrega agora um terço dos dados.

Cada valor é a mediana de três execuções do Lighthouse 13.2 no mesmo computador, com a analítica e o Firebase bloqueados nas duas versões. O blogue pequeno tem seis artigos, com fotografias até 24 megapíxeis. As suas pontuações dependem das suas imagens, do seu alojamento e dos scripts de terceiros que acrescentar.

A primeira compilação demora mais, porque o Hugo tem mais imagens para criar. Para manter os formatos originais, defina `enableWebP = false` em `params.toml`.

## Todos os layouts, arrumados

As páginas iniciais, as listas e os artigos foram-se afastando ao longo dos anos: larguras, espaços e formatos de imagem diferentes. Agora seguem um único sistema. O seu site continua reconhecível, mas as margens estão alinhadas, os cartões têm as mesmas proporções e os artigos sem índice ficam centrados.

Também pode definir a largura do texto com `article.contentWidth` e escolher como são recortadas as miniaturas e as imagens de destaque. O [guia das miniaturas]({{< ref "docs/thumbnails" >}}) mostra como.

## Novos layouts para experimentar

- **Página inicial editorial:** um cabeçalho com o seu logótipo, um título grande e uma descrição curta, com os seus artigos logo abaixo. Defina `homepage.layout = "editorial"`.
- **Listas de revista:** um artigo principal em destaque seguido de uma grelha de cartões. Defina `magazineView = true` para a página inicial, as listas ou os termos.
- **Secções aninhadas:** `list.includeSubsections = true` lista os artigos de todas as pastas de uma secção, dos mais recentes para os mais antigos.
- **Páginas de etiquetas mais ricas:** `taxonomy.showArticles = true` mostra os últimos artigos de cada etiqueta.
- **Descrições nos cartões:** `list.showDescription = true` mostra a descrição de um artigo em vez do resumo.

Os pormenores estão na [documentação dos layouts da página inicial]({{< ref "docs/homepage-layout" >}}).

## Galeria e carrossel, renovados

O carrossel acompanha agora o seu dedo, funciona com as teclas de setas e para quando alguém assume o controlo ou prefere menos movimento. A galeria consegue mostrar uma pasta inteira de imagens numa só linha, com legendas:

```md
{{</* gallery images="gallery/*" columns="3" /*/>}}
```

As galerias e os carrosséis que já tem continuam a funcionar. Veja os [shortcodes de imagens e vídeo]({{< ref "docs/shortcodes-media" >}}).

## Notas laterais e cartões de ligação

O novo shortcode `sidenote` coloca uma nota atrás de um pequeno botão{{< sidenote >}}Como esta. Funciona sem JavaScript.{{< /sidenote >}} no texto. Ao imprimir a página, a nota aparece entre parênteses.

O `linkCard` mostra outra página como cartão de pré-visualização. O título, a descrição e a imagem são obtidos quando o seu site é compilado, pelo que os seus leitores não carregam nada do outro site:

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

## Diagramas em Markdown simples

Um bloco de código `mermaid` é agora apresentado como diagrama, tal como no GitHub. O shortcode `mermaid` continua a funcionar.

## Pesquisa para sites grandes

O Fuse.js continua a ser a pesquisa predefinida. Se o seu site for grande, pode agora usar a pesquisa do próprio Hugo na mesma janela: carrega o índice em pequenas partes, em vez de tudo de uma vez. Precisa do Hugo 0.173 ou posterior e ainda é experimental no Hugo. A [documentação de configuração (em inglês)]({{< ref path="docs/configuration#theme-parameters" lang="en" >}}) explica como a ativar.

## Analítica que espera pelo consentimento

Com `requireConsent = true`, o Blowfish retém a analítica e o Firebase até o leitor aceitar. Não inclui nenhum aviso: ligue o que preferir, como mostra a [documentação dos partials]({{< ref "docs/partials#pedir-consentimento" >}}).

## Documentação para começar

- O [início rápido]({{< ref "docs/quick-start" >}}) leva-o do zero ao primeiro artigo em cinco minutos.
- As [receitas (em inglês)]({{< ref path="docs/recipes" lang="en" >}}) são configurações completas para copiar: um blogue, documentação, um portefólio, uma página de fotografias e mais.
- O [guia para mudar de tema (em inglês)]({{< ref path="docs/switching-themes" lang="en" >}}) ajuda a vir do PaperMod, do Congo ou do Stack.
- A página dos shortcodes era muito longa e agora são cinco. As ligações antigas continuam a funcionar.
- A [página de utilizadores]({{< ref "users" >}}) pode ser filtrada por tipo de site, e pode adicionar o seu com um formulário curto em vez de um pull request.

## Correções menores

- Várias cores têm melhor contraste, e os leitores de ecrã dizem agora o que significam os ícones, as visualizações e os gostos.
- Os menus e os cabeçalhos fixos já não deixam ver a página por trás.
- Os artigos relacionados mostram três entradas quando não define um limite.
- Os artigos sem data já não mostram o dia 1 de janeiro do ano 1.
- As páginas com uma imagem `feature.*` usam-na nas pré-visualizações de ligações.

## O que verificar depois de atualizar

- Os blocos de código `mermaid` que apareciam como código são agora diagramas.
- Se tem CSS próprio para larguras, espaços ou tamanhos de imagem, veja a sua página inicial, uma lista e um artigo.

O Blowfish precisa agora do Hugo 0.169.0 ou posterior e já não avisa sobre versões do Hugo mais recentes do que o tema.

## Como atualizar

Se instalou o Blowfish como módulo do Hugo:

```shell
hugo mod get -u
```

Se o instalou como submódulo do Git:

```shell
git submodule update --remote --merge
```

Vem do Blowfish 2? Siga primeiro o [guia de atualização]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Obrigado

Muitas destas funcionalidades começaram como ideias vossas. Obrigado a [chris-gillatt](https://github.com/chris-gillatt) (página inicial editorial e descrições nos cartões), [stilicho2011](https://github.com/stilicho2011) (secções aninhadas), [ferstar](https://github.com/ferstar) (blocos de código Mermaid), [hyamanieu](https://github.com/hyamanieu) (notas laterais), [juanbretti](https://github.com/juanbretti) (cartões de ligação) e [GabrielClmcn](https://github.com/GabrielClmcn) (consentimento), e a todos os que reportaram problemas.
