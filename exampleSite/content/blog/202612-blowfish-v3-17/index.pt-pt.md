---
title: "Blowfish 3.17: números legíveis, navegação mais simples e galerias que ficam no lugar"
description: "O Blowfish 3.17 formata os números grandes na língua da página, facilita a utilização do cabeçalho e do caminho de navegação com leitor de ecrã ou teclado e corrige as galerias dentro de separadores."
date: 2026-12-30
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.17 já está disponível. Torna os números grandes mais fáceis de ler, simplifica o cabeçalho e o caminho de navegação para quem usa leitor de ecrã ou teclado e corrige galerias que tapavam o conteúdo abaixo delas. Nenhuma opção ou template foi removido, mas veja a nota sobre CSS personalizado mais abaixo.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.17.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Números que se conseguem ler

O cartão do GitHub de um repositório grande mostrava `1341123`. Agora os números grandes têm separadores de milhares, de acordo com a língua da página: `1,341,123` em inglês, `1.341.123` em alemão.

Isto aplica-se aos cartões de repositórios e do Hugging Face, à contagem de palavras, ao número de artigos por etiqueta e às visualizações e gostos do Firebase. Os botões da página inicial com o número de estrelas abreviam agora um milhão de estrelas para `1M`. Não é preciso configurar nada.

## Uma ligação em vez de duas

O logótipo e o título do site no cabeçalho eram duas ligações para a mesma página. Com o teclado era preciso passar por ambas, e os leitores de ecrã liam o título duas vezes. Agora são uma única ligação, e o cabeçalho mantém o mesmo aspeto.

## Um caminho de navegação fácil de alcançar

O caminho de navegação é agora uma área de navegação com nome: quem usa leitor de ecrã pode ir diretamente até lá e deixa de ouvir a `/` entre as ligações. O nome está traduzido para as 36 línguas do tema.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por ambas as melhorias.

## Galerias em separadores

Na versão 3.16, uma galeria dentro de um separador fechado podia tapar o texto e os botões abaixo dela quando o separador era aberto. Agora as galerias organizam-se quando ficam visíveis, e os tamanhos de imagem definidos no seu próprio CSS voltam a funcionar.

Obrigado a [0zunu](https://github.com/0zunu) por ter reportado o problema.

## Desfocagem do fundo no telemóvel

Com a desfocagem do fundo ativada, uma faixa na parte inferior do ecrã ficava nítida enquanto a barra de endereço do navegador desaparecia. Agora a desfocagem cobre o ecrã inteiro.

Obrigado a [tiennm99](https://github.com/tiennm99) pela correção.

## Se usa CSS personalizado

Dois seletores podem precisar de uma pequena alteração:

- **Título do cabeçalho:** `.main-menu > a.truncate` passa a ser `.main-menu > a .truncate`.
- **Caminho de navegação:** a lista está agora dentro de um `<nav>`, pelo que `header > ol` passa a ser `header > nav > ol`.

## Correções menores

- As etiquetas "voltar ao topo" em francês e "ir para o conteúdo" em chinês simplificado dizem agora o que devem.
- A janela de pesquisa já não tem um atributo `ZgotmplZ` a mais no HTML.
- O KaTeX foi atualizado para 0.19.3 e o Chart.js para 4.6.4.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) pelas contribuições para esta versão, e a todos os que reportaram problemas e reviram alterações.
