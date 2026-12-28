---
title: "Blowfish 3.15: fórmulas com cifrão, menus mais claros e builds funcionando de novo no Windows"
description: "O Blowfish 3.15 adiciona fórmulas inline opcionais com $...$, informa aos leitores de tela para que serve o menu de idiomas e em que página você está, corrige os builds no Windows e mostra os cards de artigos em sites dentro de uma subpasta."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.15 chegou. Ele adiciona uma forma opcional de escrever fórmulas inline com um único cifrão, deixa os menus mais claros para quem usa leitor de tela ou teclado, corrige um erro de build no Windows e não tem mudanças incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Fórmulas inline com um único cifrão

Muitas ferramentas de Markdown escrevem fórmulas inline como `$x_i$`. Até agora o Blowfish exigia `\(x_i\)`, então era preciso reescrever as notas importadas. Uma nova opção aceita as duas formas nas páginas que usam o shortcode `katex`:

```toml
# config/_default/params.toml
[katex]
  enableSingleDollar = true
```

```toml
# config/_default/markup.toml
[goldmark.extensions.passthrough.delimiters]
  block = [['\[', '\]'], ['$$', '$$']]
  inline = [['\(', '\)'], ['$', '$']]
```

Ela vem desativada por padrão, porque dois preços na mesma frase, como `$5 e $10`, podem ser confundidos com uma fórmula. Os detalhes estão na [documentação dos shortcodes]({{< ref "docs/shortcodes" >}}).

Obrigado a [twj-ink](https://github.com/twj-ink) por esta opção.

## Menus que dizem onde você está

O menu de idiomas era anunciado apenas como "PT-BR". Agora os leitores de tela dizem "Idioma: PT-BR" e se a lista está aberta, e `Esc` a fecha quando o foco está dentro dela. O novo rótulo está traduzido para os 36 idiomas do tema.

Os links do menu principal, da subnavegação e do rodapé também informam aos leitores de tela em que página ou seção você está. Visualmente, nada muda.

## A busca devolve o foco

Se você abria a busca com `/` ou `Ctrl`/`Cmd` + `K` sem que nada tivesse o foco, o `Tab` seguinte ao fechamento levava ao fim da página. Agora o foco vai para o botão de busca, e a página não rola.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por tudo isso.

## Os builds voltaram a funcionar no Windows

Desde a versão 3.14.0, o build dos sites falhava no Windows quando o Git tinha baixado o tema com quebras de linha do Windows. Isso foi corrigido.

Obrigado a [vsrupeshkumar](https://github.com/vsrupeshkumar) pela correção.

## Cards de artigos em sites dentro de uma subpasta

Se o seu site fica em um caminho como `example.org/blog/`, o shortcode `article` não mostrava nada, a menos que o link incluísse esse caminho. Agora você pode omiti-lo, e os links que o incluem continuam funcionando.

Verifique uma coisa antes de atualizar um site assim: dois artigos que incorporam um ao outro travam o build. Isso já acontecia em sites sem caminho, e agora também pode acontecer no seu.

Obrigado a [tiennm99](https://github.com/tiennm99) pela correção.

## Correções menores

- O rótulo do seletor de modo claro/escuro permanece no idioma da página em sites multilíngues.
- O rodapé em bengali volta a mostrar o nome do tema.
- Uma queda do Ansible Galaxy não faz mais falhar o build de sites com vários cards `ansible` em uma página.

A faixa de versões do Hugo suportada agora vai de 0.170.0 a 0.173.1.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) pelas contribuições para esta versão, e a todos que relataram problemas e revisaram mudanças.
