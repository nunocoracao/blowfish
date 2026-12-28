---
title: Notação matemática
date: 2019-03-08
description: Uma breve amostra de notação matemática no Blowfish.
tags: ["exemplo", "katex", "matemática", "shortcodes"]
type: 'sample'
---

O KaTeX pode ser utilizado para renderizar notação matemática dentro dos artigos.

<!--more-->

{{< katex >}}

O Blowfish só incluirá os assets do KaTeX no seu projeto se utilizar notação matemática. Para que isto funcione, simplesmente inclua o [shortcode `katex`]({{< ref "docs/shortcodes-code#katex" >}}) dentro do artigo. Exemplo abaixo:

```md
{{</* katex */>}}
```
Qualquer sintaxe KaTeX nessa página será automaticamente renderizada. Utilize a referência online das [funções TeX suportadas](https://katex.org/docs/supported.html) para a sintaxe disponível.

## Notação em linha

A notação em linha pode ser gerada envolvendo a expressão com os delimitadores `\(` e `\)`.

**Exemplo:**

```tex
% Notação em linha KaTeX
Notação em linha: \(\varphi = \dfrac{1+\sqrt5}{2}= 1.6180339887…\)
```

Notação em linha: \(\varphi = \dfrac{1+\sqrt5}{2}= 1.6180339887…\)

## Notação em bloco

Alternativamente, a notação em bloco pode ser gerada utilizando delimitadores `$$`. Isto exibirá a expressão no seu próprio bloco HTML.

**Exemplo:**

```tex
% Notação em bloco KaTeX
$$
 \varphi = 1+\frac{1} {1+\frac{1} {1+\frac{1} {1+\cdots} } }
$$
```

$$
 \varphi = 1+\frac{1} {1+\frac{1} {1+\frac{1} {1+\cdots} } }
$$
