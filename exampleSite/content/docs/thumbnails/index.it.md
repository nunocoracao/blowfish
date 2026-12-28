---
title: "Miniature"
featureimage: "images/v3/thumbnails.png"
weight: 100
draft: false
description: "Attiva le miniature per i tuoi articoli."
slug: "thumbnails"
tags: ["thumbnail", "config", "docs"]
series: ["Documentazione"]
series_order: 6
---

## Miniature

Con Blowfish è facile aggiungere un supporto visivo ai tuoi articoli. Basta mettere nella cartella principale dell'articolo un file immagine (quasi tutti i formati sono supportati, ma consigliamo `.png` o `.jpg`) il cui nome inizia con `feature*`, come nell'esempio seguente.

```shell
content
└── awesome_article
    ├── index.md
    └── featured.png
```

In questo modo Blowfish sa che l'articolo ha un'immagine in evidenza, da usare sia come miniatura nel sito web sia per le schede <a target="_blank" href="https://oembed.com/">oEmbed</a> sulle piattaforme social.

## Struttura delle cartelle

Se usi singoli file `.md` per i tuoi articoli e hai una struttura simile a questa:

```shell
content
└── awesome_article.md
```

Devi trasformare il singolo file Markdown in una cartella. Crea una cartella con lo stesso nome dell'articolo e al suo interno un file `index.md`. Otterrai una struttura simile a quella qui sotto.

```shell
content
└── awesome_article
    └── index.md
```

Poi basta aggiungere un'immagine come spiegato prima. Se vuoi vedere un esempio, puoi consultare [questa pagina]({{< ref "thumbnail_sample" >}}).

## Immagini hero

Per impostazione predefinita, le miniature vengono usate come immagini hero in ogni articolo. Usa l'impostazione globale `article.showHero` o il parametro `showHero` del front matter per controllare questa funzione in tutto il sito o in un singolo articolo. Se vuoi cambiare lo stile dell'immagine hero, puoi creare un file `hero.html` in `./layouts/partials/`, che sostituirà il partial originale del tema.

## Scegliere e ritagliare le immagini

Le immagini hero e le miniature riempiono uno spazio la cui forma cambia con lo schermo, quindi i bordi vengono spesso tagliati. Tieni il soggetto vicino al centro e usa un'immagine orizzontale larga almeno 1200 pixel.

| Dove | Forma |
| --- | --- |
| Schede ed elenchi | Circa 3:2, ritagliata |
| Hero `basic` | Larga e bassa, ritagliata |
| Hero `big` | La forma dell'immagine, fino a un'altezza massima |
| Hero `background` e `thumbAndBackground` | Tutta la larghezza dietro il titolo, la più ritagliata |

Se viene tagliata la parte sbagliata, indica quale deve restare visibile o mostra l'immagine intera:

```yaml
imagePosition: "50% 20%"
imageFit: "contain"
imagePositionFeature: "left"
imageFitFeature: "contain"
```
