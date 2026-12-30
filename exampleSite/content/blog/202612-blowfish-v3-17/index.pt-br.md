---
title: "Blowfish 3.17: números legíveis, navegação mais simples e galerias que ficam no lugar"
description: "O Blowfish 3.17 formata números grandes no idioma da página, facilita o uso do cabeçalho e da trilha de navegação com leitor de tela ou teclado e corrige as galerias dentro de abas."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.17 chegou. Ele deixa os números grandes mais fáceis de ler, simplifica o cabeçalho e a trilha de navegação para quem usa leitor de tela ou teclado e corrige galerias que cobriam o conteúdo abaixo delas. Nenhuma opção ou template foi removido, mas confira a nota sobre CSS personalizado mais abaixo.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Números que dá para ler

O card do GitHub de um repositório grande mostrava `1341123`. Agora os números grandes têm separadores de milhar, de acordo com o idioma da página: `1,341,123` em inglês, `1.341.123` em alemão.

Isso vale para os cards de repositórios e do Hugging Face, a contagem de palavras, o número de artigos por tag e as visualizações e curtidas do Firebase. Os botões da página inicial com número de estrelas agora abreviam um milhão de estrelas como `1M`. Não é preciso configurar nada.

## Um link em vez de dois

O logo e o título do site no cabeçalho eram dois links para a mesma página. Com o teclado era preciso passar pelos dois, e os leitores de tela liam o título duas vezes. Agora eles são um só link, e o cabeçalho continua com a mesma aparência.

## Uma trilha de navegação fácil de alcançar

A trilha de navegação agora é uma área de navegação com nome: quem usa leitor de tela pode ir direto até ela e não ouve mais a `/` entre os links. O nome está traduzido para os 36 idiomas do tema.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) pelas duas melhorias.

## Galerias em abas

Na versão 3.16, uma galeria dentro de uma aba fechada podia cobrir o texto e os botões abaixo dela quando a aba era aberta. Agora as galerias se organizam quando ficam visíveis, e os tamanhos de imagem definidos no seu próprio CSS voltaram a funcionar.

Obrigado a [0zunu](https://github.com/0zunu) pelo relato.

## Desfoque de fundo no celular

Com o desfoque de fundo ativado, uma faixa na parte de baixo da tela ficava nítida enquanto a barra de endereço do navegador sumia. Agora o desfoque cobre a tela inteira.

Obrigado a [tiennm99](https://github.com/tiennm99) pela correção.

## Se você usa CSS personalizado

Dois seletores podem precisar de um pequeno ajuste:

- **Título do cabeçalho:** `.main-menu > a.truncate` passa a ser `.main-menu > a .truncate`.
- **Trilha de navegação:** a lista agora fica dentro de um `<nav>`, então `header > ol` passa a ser `header > nav > ol`.

## Correções menores

- Os rótulos "voltar ao topo" em francês e "ir para o conteúdo" em chinês simplificado agora dizem a coisa certa.
- A janela de busca não tem mais um atributo `ZgotmplZ` sobrando no HTML.
- O KaTeX foi atualizado para 0.19.3 e o Chart.js para 4.6.4.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) pelas contribuições para esta versão, e a todos que relataram problemas e revisaram mudanças.
