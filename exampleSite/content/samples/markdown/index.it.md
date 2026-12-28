---
title: "Markdown"
date: 2019-03-11
description: "Articolo di esempio che mostra la sintassi Markdown di base e la formattazione degli elementi HTML."
tags: ["markdown", "css", "html", "sample"]
type: 'sample'
---

Questo articolo offre un esempio della formattazione Markdown di base che puoi usare in Blowfish. Mostra anche lo stile di alcuni elementi HTML di base.

<!--more-->

## Titoli

Gli elementi HTML da `<h1>` a `<h6>` rappresentano sei livelli di titoli di sezione. `<h1>` è il livello più alto, `<h6>` il più basso.

# H1

## H2

### H3

#### H4

##### H5

###### H6

## Paragrafo

Xerum, quo qui aut unt expliquam qui dolut labo. Aque venitatiusda cum, voluptionse latur sitiae dolessi aut parist aut dollo enim qui voluptate ma dolestendit peritin re plis aut quas inctum laceat est volestemque commosa as cus endigna tectur, offic to cor sequas etum rerum idem sintibus eiur? Quianimin porecus evelectur, cum que nis nust voloribus ratem aut omnimi, sitatur? Quiatem. Nam, omnis sum am facea corem alique molestrunt et eos evelece arcillit ut aut eos eos nus, sin conecerem erum fuga. Ri oditatquam, ad quibus unda veliamenimin cusam et facea ipsamus es exerum sitate dolores editium rerore eost, temped molorro ratiae volorro te reribus dolorer sperchicium faceata tiustia prat.

Itatur? Quiatae cullecum rem ent aut odis in re eossequodi nonsequ idebis ne sapicia is sinveli squiatum, core et que aut hariosam ex eat.

## Citazioni

L'elemento blockquote rappresenta un contenuto citato da un'altra fonte. Può includere un riferimento alla fonte, che deve trovarsi in un elemento `footer` o `cite`, e modifiche nel testo come annotazioni e abbreviazioni.

### Citazione senza attribuzione

> Tiam, ad mint andaepu dandae nostion secatur sequo quae.
> **Nota** che puoi usare la _sintassi Markdown_ all'interno di una citazione.

### Citazione con attribuzione

> Don't communicate by sharing memory, share memory by communicating.<br>
> — <cite>Rob Pike[^1]</cite>

[^1]: La citazione è tratta dal [talk `about` nothing](https://www.youtube.com/watch?v=PAAkCSZUG1c) di Rob Pike al Gopherfest, 18 novembre 2015.

## Tabelle

Le tabelle non fanno parte della specifica Markdown di base, ma Hugo le supporta senza bisogno di configurazione.

| Nome  | Età |
| ----- | --- |
| Bob   | 27  |
| Alice | 23  |

### Markdown in linea nelle tabelle

| Corsivo   | Grassetto | Codice |
| --------- | -------- | ------ |
| _corsivo_ | **grassetto** | `codice` |

## Blocchi di codice

### Blocco di codice generico

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Documento HTML5 di esempio</title>
  </head>
  <body>
    <p>Test</p>
  </body>
</html>
```

### Blocco di codice con titolo e righe evidenziate

```html {title="example.html" lineNos=inline hl_lines=[4,"7-9"]}
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Documento HTML5 di esempio</title>
</head>
<body>
  <p>Test</p>
</body>
</html>
```

## Tipi di elenco

### Elenco ordinato

1. Primo elemento
2. Secondo elemento
3. Terzo elemento

### Elenco non ordinato

- Elemento dell'elenco
- Un altro elemento
- E un altro ancora

### Elenco annidato

- Frutta
  - Mela
  - Arancia
  - Banana
- Latticini
  - Latte
  - Formaggio

## Altri elementi: abbr, sub, sup, kbd, mark

<abbr title="Graphics Interchange Format">GIF</abbr> è un formato di immagine bitmap.

H<sub>2</sub>O

X<sup>n</sup> + Y<sup>n</sup> = Z<sup>n</sup>

Premi <kbd>CTRL</kbd>+<kbd>ALT</kbd>+<kbd>Canc</kbd> per terminare la sessione.

La maggior parte delle <mark>salamandre</mark> è notturna e caccia insetti, vermi e altre piccole creature.

## Immagini

Oltre allo [shortcode figure]({{< ref "../../docs/shortcodes-media#figure" >}}), puoi definire le immagini con questa sintassi Markdown:

```md
![Testo alternativo](image.jpg "Didascalia dell'immagine")
```

![Testo alternativo](../../docs/shortcodes-media/abstract.jpg "Didascalia dell'immagine")

Puoi anche sfruttare la funzione ['Markdown attributes'](https://gohugo.io/content-management/markdown-attributes/) di Hugo per aggiungere attributi personalizzati all'elemento HTML creato.
Per esempio, per impostare la larghezza di un'immagine al 50%:

```md
![Testo alternativo](image.jpg "Didascalia dell'immagine")
{style="width:50%;"}
```

![Testo alternativo](../../docs/shortcodes-media/abstract.jpg "Didascalia dell'immagine a metà larghezza")
{style="width:50%;"}

Nota che la funzione 'Markdown attributes' richiede la configurazione del renderer Goldmark.
Per maggiori informazioni, consulta la [documentazione](https://gohugo.io/content-management/markdown-attributes/) di Hugo.
