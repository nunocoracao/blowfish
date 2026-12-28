---
title: "Grafici"
date: 2019-03-06
description: "Guida all'uso di Chart.js in Blowfish"
summary: "Blowfish include Chart.js per creare grafici e visualizzazioni di dati efficaci."
tags: ["chart", "sample", "graph", "shortcodes"]
showDate: false
type: 'sample'
---

Blowfish supporta Chart.js tramite lo shortcode `chart`. Basta racchiudere il markup del grafico nello shortcode. Blowfish adatta automaticamente i grafici al parametro `colorScheme` configurato, ma puoi personalizzare i colori con la normale sintassi di Chart.js.

Per maggiori dettagli, consulta la documentazione dello [shortcode chart]({{< ref "docs/shortcodes-code#chart" >}}).

Gli esempi seguenti sono una piccola selezione tratta dalla [documentazione ufficiale di Chart.js](https://www.chartjs.org/docs/latest/samples). Puoi anche [vedere il sorgente della pagina](https://raw.githubusercontent.com/nunocoracao/blowfish/main/exampleSite/content/samples/charts/index.md) su GitHub per esaminare il markup.

## Grafico a barre

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'bar',
data: {
  labels: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio'],
  datasets: [{
    label: 'Il mio primo dataset',
    data: [65, 59, 80, 81, 56, 55, 40],
    backgroundColor: [
      'rgba(255, 99, 132, 0.2)',
      'rgba(255, 159, 64, 0.2)',
      'rgba(255, 205, 86, 0.2)',
      'rgba(75, 192, 192, 0.2)',
      'rgba(54, 162, 235, 0.2)',
      'rgba(153, 102, 255, 0.2)',
      'rgba(201, 203, 207, 0.2)'
    ],
    borderColor: [
      'rgb(255, 99, 132)',
      'rgb(255, 159, 64)',
      'rgb(255, 205, 86)',
      'rgb(75, 192, 192)',
      'rgb(54, 162, 235)',
      'rgb(153, 102, 255)',
      'rgb(201, 203, 207)'
    ],
    borderWidth: 1
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

## Grafico a linee

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'line',
data: {
  labels: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio'],
  datasets: [{
    label: 'Il mio primo dataset',
    data: [65, 59, 80, 81, 56, 55, 40],
    tension: 0.2
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->

## Grafico ad anello

<!-- prettier-ignore-start -->
{{< chart >}}
type: 'doughnut',
data: {
  labels: ['Rosso', 'Blu', 'Giallo'],
  datasets: [{
    label: 'Il mio primo dataset',
    data: [300, 50, 100],
    backgroundColor: [
      'rgba(255, 99, 132, 0.7)',
      'rgba(54, 162, 235, 0.7)',
      'rgba(255, 205, 86, 0.7)'
    ],
    borderWidth: 0,
    hoverOffset: 4
  }]
}
{{< /chart >}}
<!-- prettier-ignore-end -->
