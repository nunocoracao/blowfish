---
title: "Blowfish 3.15: formule con il simbolo del dollaro, menu più chiari e build di nuovo funzionanti su Windows"
description: "Blowfish 3.15 aggiunge formule in linea facoltative con $...$, comunica agli screen reader a cosa serve il menu delle lingue e in quale pagina ti trovi, corregge le build su Windows e mostra le schede degli articoli nei siti in una sottocartella."
date: 2026-12-28
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
Blowfish 3.15 è disponibile. Aggiunge un modo facoltativo di scrivere formule in linea con un solo simbolo del dollaro, rende i menu più chiari per chi usa screen reader o tastiera, corregge un errore di build su Windows e non contiene modifiche incompatibili.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.15.0" target="_blank" >}}
Note di rilascio su GitHub
{{< /button >}}

## Formule in linea con un solo simbolo del dollaro

Molti strumenti Markdown scrivono le formule in linea come `$x_i$`. Finora Blowfish richiedeva `\(x_i\)`, quindi le note importate andavano riscritte. Una nuova opzione accetta entrambe le forme nelle pagine che usano lo shortcode `katex`:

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

È disattivata per impostazione predefinita, perché due prezzi nella stessa frase, come `$5 e $10`, possono essere scambiati per una formula. I dettagli sono nella [documentazione degli shortcode]({{< ref "docs/shortcodes" >}}).

Grazie a [twj-ink](https://github.com/twj-ink) per questa opzione.

## Menu che dicono dove ti trovi

Il menu delle lingue veniva annunciato solo come "IT". Ora gli screen reader annunciano "Lingua: IT" e se l'elenco è aperto, ed `Esc` lo chiude quando il focus è al suo interno. La nuova etichetta è tradotta in tutte le 36 lingue del tema.

Anche i link del menu principale, della sottonavigazione e del piè di pagina indicano agli screen reader in quale pagina o sezione ti trovi. Visivamente non cambia nulla.

## La ricerca restituisce il focus

Se aprivi la ricerca con `/` o `Ctrl`/`Cmd` + `K` senza che nulla avesse il focus, dopo la chiusura il `Tab` successivo ti portava alla fine della pagina. Ora il focus va al pulsante di ricerca e la pagina non scorre.

Grazie a [Timdebruijn](https://github.com/Timdebruijn) per tutto questo.

## Le build funzionano di nuovo su Windows

Dalla versione 3.14.0 la build dei siti falliva su Windows quando Git aveva scaricato il tema con i fine riga di Windows. Ora è corretto.

Grazie a [vsrupeshkumar](https://github.com/vsrupeshkumar) per la correzione.

## Schede degli articoli nei siti in una sottocartella

Se il tuo sito si trova sotto un percorso, come `example.org/blog/`, lo shortcode `article` non mostrava nulla a meno che il link non includesse quel percorso. Ora puoi ometterlo, e i link che lo includono continuano a funzionare.

Una cosa da controllare prima di aggiornare un sito di questo tipo: due articoli che si incorporano a vicenda bloccano la build. Succedeva già nei siti senza percorso, e ora può succedere anche nel tuo.

Grazie a [tiennm99](https://github.com/tiennm99) per la correzione.

## Correzioni minori

- L'etichetta del selettore chiaro/scuro resta nella lingua della pagina nei siti multilingue.
- Il piè di pagina in bengalese mostra di nuovo il nome del tema.
- Un'interruzione di Ansible Galaxy non fa più fallire la build dei siti con più schede `ansible` in una pagina.

L'intervallo di versioni di Hugo supportato è ora da 0.170.0 a 0.173.1.

## Come aggiornare

Se hai installato Blowfish come modulo Hugo:

```shell
hugo mod get -u
```

Se lo hai installato come sottomodulo Git:

```shell
git submodule update --remote --merge
```

Arrivi da Blowfish 2? Segui prima la [guida all'aggiornamento]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Grazie

Grazie a [Timdebruijn](https://github.com/Timdebruijn), [twj-ink](https://github.com/twj-ink), [vsrupeshkumar](https://github.com/vsrupeshkumar), [tiennm99](https://github.com/tiennm99) e [ahugais](https://github.com/ahugais) per i loro contributi a questa versione, e a tutte le persone che hanno segnalato problemi e revisionato le modifiche.
