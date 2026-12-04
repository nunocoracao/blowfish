---
title: "Scrivi per il blog di Blowfish"
aliases: ["/guides/template/"]
description: "Come contribuire con un articolo al blog di Blowfish, con una cartella di partenza da copiare."
date: 2026-12-04
showDate: false
build:
  list: never
---

Il blog di Blowfish è aperto agli articoli della comunità: tutorial, casi di studio, consigli e storie su ciò che hai realizzato con il tema. Questa pagina è sia la guida sia il modello. Copia la sua cartella, sostituisci il contenuto e apri una pull request.

## Cosa rende buono un articolo

- Insegna qualcosa di pratico su Blowfish o Hugo.
- È un lavoro tuo e vuoi pubblicarlo qui.
- È scritto in inglese. Le traduzioni nelle altre lingue del sito sono benvenute ma facoltative.

## Prepara il tuo articolo

1. Crea un fork del repository e clonalo:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copia la cartella `exampleSite/content/blog/template` e rinomina la copia `YYYYMM-titolo-breve`, in minuscolo, con trattini e senza spazi.
3. Tieni `index.md` ed elimina i file delle altre lingue, a meno che tu non voglia tradurli.

## Compila il front matter

Sostituisci il front matter di `index.md` con il tuo:

```yaml
---
title: "Il titolo del tuo articolo"
description: "Una frase su ciò che il lettore imparerà"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

Questa pagina è nascosta dall'elenco del blog tramite l'impostazione `build`. Non copiare quel blocco, altrimenti il tuo articolo non comparirà.

Hai già pubblicato l'articolo sul tuo sito? Aggiungi `externalUrl` con il suo indirizzo e il blog rimanderà direttamente lì.

## Aggiungi le immagini

Sostituisci `featured.jpg` con la tua immagine di copertina. Viene usata come miniatura nell'elenco del blog e in testa all'articolo.

Metti le altre immagini nella cartella `img` e richiamale così:

```markdown
![Esempio](img/example.jpg "Didascalia dell'immagine")
```

![Esempio](img/example.jpg "Didascalia dell'immagine")

## Anteprima

Avvia il sito di esempio e controlla il tuo articolo su `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Apri una pull request

Apri una pull request per ogni articolo. Grazie per il tuo contributo a Blowfish.
