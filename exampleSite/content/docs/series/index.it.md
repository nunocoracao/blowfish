---
title: "Serie"
featureimage: "images/v3/series.png"
weight: 120
draft: false
description: "Scopri come raggruppare gli articoli in una serie."
slug: "series"
tags: ["series", "docs"]
series: ["Documentazione"]
series_order: 11
seriesOpened: true
---

Blowfish permette di raggruppare più articoli in una "serie". Se inserisci un articolo in una serie, la sua pagina mostra anche gli altri articoli della serie e offre un modo rapido per spostarsi tra loro. Puoi vederne un esempio qui sopra.

## Creare la tassonomia
Il primo passo per attivare le serie è creare la tassonomia `series`. Basta aggiungerla all'elenco delle tassonomie nel file `hugo.toml`.

```toml
[taxonomies]
  tag = "tags"
  category = "categories"
  author = "authors"
  series = "series"
```

## Contrassegnare gli articoli

Poi devi solo contrassegnare ogni articolo con i parametri `series` e `series_order`. Il parametro `series` è l'id e il nome della serie in cui inserisci l'articolo (anche se la variabile è un array, consigliamo di assegnare ogni articolo a una sola serie). Il parametro `series_order` definisce la posizione dell'articolo nella serie. Nell'esempio seguente l'articolo è il numero `11` della serie `Documentazione`.

```md
series: ["Documentazione"]
series_order: 11
```

## Comportamento delle serie
Quando un articolo fa parte di una serie, il modulo della serie compare automaticamente, come vedi per esempio in questa pagina. Puoi scegliere se il modulo è aperto all'inizio con la variabile globale `article.seriesOpened` in `params.toml`, oppure con il parametro `seriesOpened` del front matter per il singolo articolo.
