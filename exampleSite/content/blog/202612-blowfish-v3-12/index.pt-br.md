---
title: "Blowfish 3.12: links externos acessíveis e um llms.txt mais completo"
description: "O Blowfish 3.12 avisa os usuários de leitores de tela quando um link abre em uma nova aba, adiciona descrições de página ao llms.txt e atualiza as bibliotecas incluídas."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.12 está disponível. É uma versão pequena: uma melhoria de acessibilidade, um `llms.txt` mais útil, bibliotecas incluídas atualizadas e nenhuma mudança incompatível.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Links externos anunciam a nova aba

Por padrão, o Blowfish abre links externos em Markdown em uma nova aba. Até agora, nada avisava os usuários de leitores de tela, que podiam acabar em uma nova aba onde o botão Voltar não funciona mais.

A partir da versão 3.12, esses links trazem a nota traduzida "(abre em uma nova aba)", que os leitores de tela anunciam depois do texto do link. A nota é invisível na página e não aparece no índice de busca, no feed RSS nem nos resumos. Ela está disponível nos 36 idiomas suportados pelo tema.

A nota segue a opção existente `article.externalLinkForceNewTab`. Ao desativá-la, tanto a nova aba quanto a nota deixam de existir:

```toml
[article]
  externalLinkForceNewTab = false
```

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por esta contribuição.

## Descrições de página no llms.txt

Se o seu site publica um `llms.txt`, cada entrada agora termina com uma nota curta retirada da `description` da página ou, quando ela não existe, do seu resumo:

```text
- [Instalação](https://example.com/docs/installation/): Como instalar o tema Blowfish.
```

As páginas sem nenhuma das duas são listadas como antes. Para um resultado melhor, dê às suas páginas uma `description` concisa. Obrigado a [PierreMesure](https://github.com/PierreMesure).

## Bibliotecas atualizadas

As bibliotecas incluídas no tema foram atualizadas:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (esta versão muda a forma como a reprodução começa no Safari do iPhone e do iPad)

A faixa de versões do Hugo suportada agora vai de 0.168.0 a 0.171.0.

## Um blog para este site

A seção de Guias deste site agora é o blog que você está lendo, e os links antigos para `/guides/` redirecionam para cá. Artigos da comunidade são bem-vindos: [veja como escrever um]({{< ref "blog/template" >}}).

## Como atualizar

Se você instalou o Blowfish como módulo do Hugo:

```shell
hugo mod get -u
```

Se você o instalou como submódulo do Git:

```shell
git submodule update --remote --merge
```

Vindo do Blowfish 2? Siga primeiro o [guia de atualização]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Obrigado

Quatro pessoas fizeram a sua primeira contribuição nesta versão: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Obrigado a elas e a todos que relataram problemas e revisaram mudanças.
