---
title: "Blowfish 3.15: fórmulas com cifrão, menus mais claros e compilação de novo a funcionar no Windows"
description: "O Blowfish 3.15 acrescenta fórmulas em linha opcionais com $...$, indica aos leitores de ecrã para que serve o menu de idiomas e em que página está, corrige a compilação no Windows e mostra os cartões de artigos em sites dentro de uma subpasta."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.15 já está disponível. Acrescenta uma forma opcional de escrever fórmulas em linha com um único cifrão, torna os menus mais claros para quem usa leitor de ecrã ou teclado, corrige um erro de compilação no Windows e não tem alterações incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Fórmulas em linha com um único cifrão

Muitas ferramentas de Markdown escrevem fórmulas em linha como `$x_i$`. Até agora o Blowfish exigia `\(x_i\)`, pelo que era preciso reescrever as notas importadas. Uma nova opção aceita as duas formas nas páginas que usam o shortcode `katex`:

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

Está desativada por predefinição, porque dois preços na mesma frase, como `$5 e $10`, podem ser confundidos com uma fórmula. Os detalhes estão na [documentação dos shortcodes]({{< ref "docs/shortcodes" >}}).

Obrigado a [twj-ink](https://github.com/twj-ink) por esta opção.

## Menus que dizem onde está

O menu de idiomas era anunciado apenas como "PT-PT". Agora os leitores de ecrã dizem "Idioma: PT-PT" e se a lista está aberta, e `Esc` fecha-a quando o foco está dentro dela. A nova etiqueta está traduzida para as 36 línguas do tema.

As ligações do menu principal, da subnavegação e do rodapé também indicam aos leitores de ecrã em que página ou secção está. Visualmente, nada muda.

## A pesquisa devolve o foco

Se abrisse a pesquisa com `/` ou `Ctrl`/`Cmd` + `K` sem que nada tivesse o foco, o `Tab` seguinte ao fecho levava-o ao fim da página. Agora o foco vai para o botão de pesquisa e a página não se desloca.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por tudo isto.

## A compilação volta a funcionar no Windows

Desde a versão 3.14.0, a compilação dos sites falhava no Windows quando o Git tinha obtido o tema com fins de linha do Windows. Está corrigido.

Obrigado a [vsrupeshkumar](https://github.com/vsrupeshkumar) pela correção.

## Cartões de artigos em sites dentro de uma subpasta

Se o seu site estiver num caminho como `example.org/blog/`, o shortcode `article` não mostrava nada, a menos que a ligação incluísse esse caminho. Agora pode omiti-lo, e as ligações que o incluem continuam a funcionar.

Verifique uma coisa antes de atualizar um site assim: dois artigos que se incorporam um ao outro bloqueiam a compilação. Já acontecia em sites sem caminho, e agora também pode acontecer no seu.

Obrigado a [tiennm99](https://github.com/tiennm99) pela correção.

## Correções menores

- A etiqueta do seletor de modo claro/escuro mantém-se na língua da página em sites multilingues.
- O rodapé em bengali volta a mostrar o nome do tema.
- Uma falha do Ansible Galaxy já não impede a compilação de sites com vários cartões `ansible` numa página.

O intervalo de versões do Hugo suportado passa a ser de 0.170.0 a 0.173.1.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) pelas contribuições para esta versão, e a todos os que reportaram problemas e reviram alterações.
