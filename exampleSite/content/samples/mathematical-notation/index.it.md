---
title: Notazione matematica
date: 2019-03-08
description: Un breve esempio di notazione matematica in Blowfish.
tags: ["sample", "katex", "maths", "shortcodes"]
type: 'sample'
---

Puoi usare KaTeX per mostrare la notazione matematica negli articoli.

<!--more-->

{{< katex >}}

Blowfish include gli asset di KaTeX nel tuo progetto solo se usi la notazione matematica. Per attivarla, inserisci lo [shortcode `katex`]({{< ref "docs/shortcodes-code#katex" >}}) nell'articolo, come nell'esempio seguente:

```md
{{</* katex */>}}
```
Tutta la sintassi KaTeX in quella pagina verrà poi convertita automaticamente. Per la sintassi disponibile, consulta il riferimento online delle [funzioni TeX supportate](https://katex.org/docs/supported.html).

## Notazione in linea

Per la notazione in linea, racchiudi l'espressione tra i delimitatori `\(` e `\)`.

**Esempio:**

```tex
% Notazione in linea KaTeX
Notazione in linea: \(\varphi = \dfrac{1+\sqrt5}{2}= 1.6180339887…\)
```

Notazione in linea: \(\varphi = \dfrac{1+\sqrt5}{2}= 1.6180339887…\)

## Notazione a blocco

In alternativa, puoi creare una notazione a blocco con i delimitatori `$$`. L'espressione verrà mostrata in un proprio blocco HTML.

**Esempio:**

```tex
% Notazione a blocco KaTeX
$$
 \varphi = 1+\frac{1} {1+\frac{1} {1+\frac{1} {1+\cdots} } }
$$
```

$$
 \varphi = 1+\frac{1} {1+\frac{1} {1+\frac{1} {1+\cdots} } }
$$
