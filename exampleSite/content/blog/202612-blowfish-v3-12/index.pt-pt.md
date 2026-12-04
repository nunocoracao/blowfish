---
title: "Blowfish 3.12: ligações externas acessíveis e um llms.txt mais completo"
description: "O Blowfish 3.12 avisa os utilizadores de leitores de ecrã quando uma ligação abre num novo separador, adiciona descrições de página ao llms.txt e atualiza as bibliotecas incluídas."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.12 está disponível. É uma versão pequena: uma melhoria de acessibilidade, um `llms.txt` mais útil, bibliotecas incluídas atualizadas e nenhuma alteração incompatível.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## As ligações externas anunciam o novo separador

Por omissão, o Blowfish abre as ligações externas em Markdown num novo separador. Até agora, nada avisava os utilizadores de leitores de ecrã, que podiam acabar num novo separador onde o botão Retroceder já não funciona.

A partir da versão 3.12, essas ligações incluem a nota traduzida "(abre num novo separador)", que os leitores de ecrã anunciam depois do texto da ligação. A nota é invisível na página e não aparece no índice de pesquisa, no feed RSS nem nos resumos. Está disponível nos 36 idiomas suportados pelo tema.

A nota segue a opção existente `article.externalLinkForceNewTab`. Ao desativá-la, tanto o novo separador como a nota deixam de existir:

```toml
[article]
  externalLinkForceNewTab = false
```

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por esta contribuição.

## Descrições de página no llms.txt

Se o seu site publica um `llms.txt`, cada entrada termina agora com uma nota curta retirada da `description` da página ou, quando esta não existe, do seu resumo:

```text
- [Instalação](https://example.com/docs/installation/): Como instalar o tema Blowfish.
```

As páginas sem nenhuma das duas são listadas como antes. Para um melhor resultado, dê às suas páginas uma `description` concisa. Obrigado a [PierreMesure](https://github.com/PierreMesure).

## Bibliotecas atualizadas

As bibliotecas incluídas no tema foram atualizadas:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (esta versão altera a forma como a reprodução começa no Safari do iPhone e do iPad)

O intervalo de versões do Hugo suportado é agora de 0.168.0 a 0.171.0.

## Um blogue para este site

A secção de Guias deste site é agora o blogue que está a ler, e as ligações antigas para `/guides/` redirecionam para aqui. Os artigos da comunidade são bem-vindos: [veja como escrever um]({{< ref "blog/template" >}}).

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

Quatro pessoas fizeram a sua primeira contribuição nesta versão: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Obrigado a elas e a todos os que reportaram problemas e reviram alterações.
