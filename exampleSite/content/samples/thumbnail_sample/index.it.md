---
title: "Miniature"
date: 2022-09-26
draft: false
description: "Attiva le miniature per i tuoi articoli."
slug: "thumbnail_sample"
tags: ["thumbnail", "sample"]
summary: "Un rapido esempio di come iniziare a usare le miniature nei tuoi articoli."
type: 'sample'
---

Un rapido esempio di come iniziare a usare le miniature nei tuoi articoli.

Se la tipica cartella di un tuo articolo è simile a questa:

```shell
content
└── awesome_article.md
```

Devi trasformare il singolo file markdown in una cartella. Crea una cartella con lo stesso nome dell'articolo e al suo interno un file `index.md`. Otterrai una struttura simile a quella qui sotto.

```shell
content
└── awesome_article
    └── featured.png
```

Nella cartella dell'articolo puoi ora aggiungere un file immagine (quasi tutti i formati sono supportati, ma consigliamo `.png` o `.jpg`) il cui nome inizia con `feature*`. Ecco un esempio.

```shell
content
└── awesome_article
    ├── index.md
    └── featured.png
```

In questo modo Blowfish sa che l'articolo ha un'immagine in evidenza, da usare sia come miniatura nel sito web sia per le schede <a target="_blank" href="https://oembed.com/">oEmbed</a> sulle piattaforme social. Per fare una prova, copia e incolla l'URL di questo articolo in una piattaforma che mostra gli oEmbed (per esempio Twitter, WhatsApp o Telegram) e guarda il risultato.
