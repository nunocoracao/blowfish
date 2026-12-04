---
title: "Blowfish 3.12: link esterni accessibili e un llms.txt più ricco"
description: "Blowfish 3.12 avvisa chi usa uno screen reader quando un link si apre in una nuova scheda, aggiunge le descrizioni delle pagine a llms.txt e aggiorna le librerie incluse."
date: 2026-12-04
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.12 è disponibile. È una versione piccola: un miglioramento di accessibilità, un `llms.txt` più utile, librerie incluse aggiornate e nessuna modifica incompatibile.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.12.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## I link esterni annunciano la nuova scheda

Per impostazione predefinita, Blowfish apre i link Markdown esterni in una nuova scheda. Finora nulla lo segnalava a chi usa uno screen reader, che poteva ritrovarsi in una nuova scheda in cui il pulsante Indietro non funziona più.

Dalla versione 3.12, questi link riportano la nota tradotta "(si apre in una nuova scheda)", che gli screen reader annunciano dopo il testo del link. La nota è invisibile nella pagina e non compare nell'indice di ricerca, nel feed RSS né nei riepiloghi. È disponibile in tutte le 36 lingue supportate dal tema.

La nota segue l'opzione esistente `article.externalLinkForceNewTab`. Disattivandola, scompaiono sia la nuova scheda sia la nota:

```toml
[article]
  externalLinkForceNewTab = false
```

Grazie a [Timdebruijn](https://github.com/Timdebruijn) per questo contributo.

## Descrizioni delle pagine in llms.txt

Se il tuo sito pubblica un `llms.txt`, ogni voce ora termina con una breve nota tratta dalla `description` della pagina oppure, se manca, dal suo riepilogo:

```text
- [Installazione](https://example.com/docs/installation/): Come installare il tema Blowfish.
```

Le pagine prive di entrambi vengono elencate come prima. Per un risultato migliore, assegna alle tue pagine una `description` concisa. Grazie a [PierreMesure](https://github.com/PierreMesure).

## Librerie aggiornate

Le librerie incluse nel tema sono state aggiornate:

- Mermaid 12.4.0
- Chart.js 4.6.2
- lite-youtube-embed 0.4.0 (questa versione cambia il modo in cui parte la riproduzione in Safari su iPhone e iPad)

L'intervallo di versioni di Hugo supportato va ora da 0.168.0 a 0.171.0.

## Un blog per questo sito

La sezione Guide di questo sito è ora il blog che stai leggendo, e i vecchi link `/guides/` reindirizzano qui. Gli articoli della comunità sono benvenuti: [scopri come scriverne uno]({{< ref "blog/template" >}}).

## Come aggiornare

Se hai installato Blowfish come modulo Hugo:

```shell
hugo mod get -u
```

Se lo hai installato come sottomodulo Git:

```shell
git submodule update --remote --merge
```

Arrivi da Blowfish 2? Segui prima la [guida di aggiornamento]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Grazie

Quattro persone hanno dato il loro primo contributo in questa versione: [mario-ebenhofer](https://github.com/mario-ebenhofer), [steve-legere](https://github.com/steve-legere), [sebastianolmos](https://github.com/sebastianolmos), [Timdebruijn](https://github.com/Timdebruijn). Grazie a loro e a chiunque abbia segnalato problemi e revisionato le modifiche.
