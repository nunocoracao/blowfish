---
title: "Personalizzazione avanzata"
featureimage: "images/v3/advanced-customisation.png"
weight: 130
draft: false
description: "Scopri come compilare Blowfish manualmente."
slug: "advanced-customisation"
tags: ["advanced", "css", "docs"]
series: ["Documentazione"]
series_order: 13
---

Ci sono molti modi per apportare modifiche avanzate a Blowfish. Continua a leggere per scoprire che cosa puoi personalizzare e qual è il modo migliore per ottenere il risultato che vuoi.

Se ti servono altri consigli, pubblica le tue domande nelle [GitHub Discussions](https://github.com/nunocoracao/blowfish/discussions).

## Struttura di un progetto Hugo

Prima di iniziare, una breve nota sulla [struttura di un progetto Hugo](https://gohugo.io/getting-started/directory-structure/) e sulle buone pratiche per gestire i contenuti e le personalizzazioni del tema.

{{< alert >}}
**In sintesi:** non modificare mai direttamente i file del tema. Fai le personalizzazioni solo nelle sottocartelle del tuo progetto Hugo, non nella cartella themes.
{{< /alert >}}

Blowfish è pensato per sfruttare tutte le pratiche standard di Hugo. Ogni aspetto del tema può essere personalizzato e sovrascritto senza cambiare i file principali. In questo modo gli aggiornamenti sono semplici e hai il pieno controllo sull'aspetto del tuo sito web.

Per ottenere questo risultato, non dovresti mai modificare a mano i file del tema. Che tu lo installi con i moduli Hugo, come sottomodulo git o copiandolo a mano nella cartella `themes/`, lascia sempre intatti questi file.

Il modo corretto per cambiare un comportamento del tema è sovrascrivere i file usando il potente [ordine di ricerca dei file](https://gohugo.io/templates/lookup-order/) di Hugo. In sintesi, quest'ordine fa sì che i file nella cartella del tuo progetto abbiano automaticamente la precedenza su quelli del tema.

Per esempio, se vuoi sovrascrivere il template principale degli articoli di Blowfish, ti basta creare un tuo file `layouts/_default/single.html` nella cartella principale del progetto. Questo file sostituirà il `single.html` del tema senza modificare il tema stesso. Funziona con qualsiasi file del tema: template HTML, partial, shortcode, file di configurazione, dati, asset e così via.

Se segui questa semplice pratica, potrai sempre aggiornare il tema (o provarne versioni diverse) senza il timore di perdere le tue modifiche.

## Modificare le impostazioni di ottimizzazione delle immagini

Hugo ha diversi metodi integrati per ridimensionare, ritagliare e ottimizzare le immagini.

Per esempio, `layouts/partials/article-link/card.html` crea le miniature con questo codice:

```go
{{ $image := partial "functions/responsive-image.html" (dict "resource" . "widths" (slice 400 600 900) "src" 600) }}
```

L'immagine viene ridimensionata a 400, 600 e 900 pixel di larghezza mantenendo le proporzioni, e il browser carica quella adatta.

Le configurazioni predefinite delle immagini, come il [punto di ancoraggio](https://gohugo.io/content-management/image-processing/#anchor), si possono impostare anche nella [configurazione del sito](https://gohugo.io/content-management/image-processing/#processing-options), oltre che nel template.

Per saperne di più, consulta la [documentazione di Hugo sull'elaborazione delle immagini](https://gohugo.io/content-management/image-processing/#image-processing-methods).

## Schemi di colori

Blowfish include diversi schemi di colori pronti all'uso. Per cambiare lo schema di base, imposta il parametro `colorScheme` del tema. Consulta la sezione [Per iniziare]({{< ref "getting-started#schemi-di-colori" >}}) per saperne di più sugli schemi inclusi.

Oltre agli schemi predefiniti, puoi anche crearne di tuoi e cambiare lo stile dell'intero sito come preferisci. Per creare uno schema, metti un file `<scheme-name>.css` nella cartella `assets/css/schemes/`. Una volta creato il file, basta indicarne il nome nella configurazione del tema.

{{< alert "github">}}
**Nota:** generare questi file a mano può essere difficile. Ho creato uno strumento da terminale in `nodejs` che aiuta a farlo, [Fugu](https://github.com/nunocoracao/fugu). In breve, gli passi i tre valori `hex` principali della tua palette e il programma genera un file css da importare direttamente in Blowfish.
{{< /alert >}}


Blowfish definisce una palette di tre colori usata in tutto il tema. I tre colori sono definiti come varianti `neutral`, `primary` e `secondary`, ognuna con dieci tonalità.

Per il modo in cui Tailwind CSS 3.0 calcola i colori con opacità, i colori dello schema devono [rispettare un formato particolare](https://github.com/adamwathan/tailwind-css-variable-text-opacity-demo), cioè indicare i valori di rosso, verde e blu.

```css
:root {
  --color-primary-500: 139, 92, 246;
}
```

Questo esempio definisce una variabile CSS per il colore `primary-500` con un valore di rosso di `139`, di verde di `92` e di blu di `246`.

Usa uno dei fogli di stile esistenti del tema come modello. Puoi definire liberamente i tuoi colori, ma se cerchi ispirazione dai un'occhiata al [riferimento ufficiale della palette di Tailwind](https://tailwindcss.com/docs/customizing-colors#color-palette-reference).

## Sovrascrivere il foglio di stile

A volte serve uno stile personalizzato per i tuoi elementi HTML. Blowfish lo prevede e ti permette di sovrascrivere gli stili predefiniti con un tuo foglio di stile CSS. Basta creare un file `custom.css` nella cartella `assets/css/` del progetto.

Il file `custom.css` viene minificato da Hugo e caricato automaticamente dopo tutti gli altri stili del tema, quindi tutto ciò che contiene ha la precedenza sui valori predefiniti.

### Usare altri font

Con Blowfish è facile cambiare il font del sito. Dopo aver creato un file `custom.css` nella cartella `assets/css/` del progetto, metti il file del font in una cartella `fonts` dentro la cartella principale `static`.

```shell
.
├── assets
│   └── css
│       └── custom.css
...
└─── static
    └── fonts
        └─── font.ttf

```

Il font è ora disponibile per il sito web. Puoi importarlo in `custom.css` e usarlo dove preferisci. L'esempio seguente mostra come sostituire il font per tutto l'elemento `html`.

```css
@font-face {
    font-family: font;
    src: url('/fonts/font.ttf');
}

html {
    font-family: font;
}
```

### Regolare la dimensione del testo

Cambiare la dimensione del testo del sito è un esempio di come sovrascrivere il foglio di stile predefinito. Con Blowfish è semplice, perché tutte le dimensioni del testo nel tema sono proporzionali a quella di base dell'HTML. Tailwind imposta come valore predefinito `12pt`, ma puoi cambiarlo con quello che preferisci.

Crea un file `custom.css` seguendo le [istruzioni qui sopra]({{< ref "#sovrascrivere-il-foglio-di-stile" >}}) e aggiungi la dichiarazione CSS seguente:

```css
/* Aumenta la dimensione predefinita del testo */
html {
  font-size: 13pt;
}
```

Cambiando solo questo valore, tutte le dimensioni del testo del sito si adattano di conseguenza. Per ingrandire il testo, usa quindi un valore maggiore di `12pt`. Per rimpicciolirlo, usa un valore minore di `12pt`.

### Cambiare il tema dell'evidenziazione della sintassi

Per cambiare il tema dell'evidenziazione della sintassi, crea `assets/css/custom.css` e aggiungi quanto segue:

```css
.chroma,
.chroma *,
.chroma:is(.dark *),
.chroma:is(.dark *) * {
  color: unset;
  font-weight: unset;
  font-style: unset;
}
```

Questo azzera gli stili predefiniti di Chroma. Il passo successivo è aggiungere gli stili di Chroma al tuo file CSS con il comando `hugo gen chromastyles`:

```sh
# Mac/Linux
(echo 'html:not(.dark) {'; hugo gen chromastyles --style=emacs; echo '}') >> assets/css/custom.css
(echo 'html.dark {'; hugo gen chromastyles --style=evergarden; echo '}') >> assets/css/custom.css

# Windows PowerShell
# Questo comando non funziona in CMD: va eseguito in PowerShell
@("html:not(.dark) {"; (hugo gen chromastyles --style=emacs); "}") | Add-Content -Path "assets/css/custom.css"
@("html.dark {"; (hugo gen chromastyles --style=evergarden); "}") | Add-Content -Path "assets/css/custom.css"
```

Trovi tutti gli stili disponibili nella [documentazione di Hugo](https://gohugo.io/quick-reference/syntax-highlighting-styles/#styles).

## Compilare il CSS del tema dai sorgenti

Per una modifica importante, puoi ricompilare da zero tutto il CSS del tema. È utile se vuoi cambiare la configurazione di Tailwind o aggiungere altre classi Tailwind al foglio di stile principale.

> [!INFO]
> La compilazione manuale del tema è pensata per utenti esperti.

### Come funziona

Tailwind [analizza i file del progetto](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) come semplice testo per trovare ciò che somiglia a una classe, poi genera il CSS solo per le utility che riconosce e che compaiono davvero in quei file.

I passaggi seguenti spiegano come installare Tailwind e configurarlo in modo che l'analisi comprenda i file sorgente del tema. Tutti i comandi valgono per chi ha installato il tema come [sottomodulo Git]({{< ref "installation" >}}). Chi usa i moduli Hugo deve prima copiare i sorgenti del tema nella cartella `_vendor` con `hugo mod vendor` e adattare i percorsi nei comandi.

### Installare le dipendenze

Per far funzionare tutto, devi spostarti nella cartella `themes/blowfish/` e installare le dipendenze del progetto. Per questo passaggio ti serve [npm](https://docs.npmjs.com/cli/v7/configuring-npm/install) sul tuo computer.

```shell
cd themes/blowfish
npm install
```

### Eseguire il compilatore di Tailwind

Una volta installate le dipendenze, non resta che usare la [CLI di Tailwind](https://tailwindcss.com/docs/installation/tailwind-cli) per avviare il compilatore JIT. Torna nella cartella principale del tuo progetto Hugo ed esegui questo comando:

```shell
cd ../..
node ./themes/blowfish/node_modules/@tailwindcss/cli/dist/index.mjs -c ./themes/blowfish/tailwind.config.js -i ./themes/blowfish/assets/css/main.css -o ./assets/css/compiled/main.css --jit
```

Il comando è un po' brutto per via dei percorsi, ma in sostanza chiami la CLI di Tailwind e le indichi dove si trovano il suo file di configurazione e il file `main.css` del tema, e poi dove mettere il CSS compilato. Per il modo in cui Hugo gestisce la gerarchia dei file, il CSS compilato nel tuo progetto sostituirà automaticamente quello incluso nel tema.

Ogni volta che modifichi i layout e ti servono nuovi stili Tailwind CSS, riesegui il comando per generare il nuovo file CSS. Puoi anche aggiungere `-w` alla fine del comando per eseguire il compilatore JIT in modalità watch.

### Creare uno script di build

Per completare il tutto, puoi semplificare il processo creando degli alias per questi comandi oppure fare come me e aggiungere alla cartella principale del progetto un `package.json` con gli script necessari...

```js
// package.json

{
  "name": "my-website",
  "version": "1.0.0",
  "description": "",
  "scripts": {
    "server": "hugo server -b http://localhost -p 8000",
    "dev": "cross-env NODE_ENV=development ./themes/blowfish/node_modules/@tailwindcss/cli/dist/index.mjs -c ./themes/blowfish/tailwind.config.js -i ./themes/blowfish/assets/css/main.css -o ./assets/css/compiled/main.css --jit -w",
    "build": "cross-env NODE_ENV=production ./themes/blowfish/node_modules/@tailwindcss/cli/dist/index.mjs -c ./themes/blowfish/tailwind.config.js -i ./themes/blowfish/assets/css/main.css -o ./assets/css/compiled/main.css --jit"
  },
  // e altro...
}
```

Ora, quando vuoi lavorare al design del sito, esegui `npm run dev` e il compilatore partirà in modalità watch. Quando sei pronto a pubblicare, esegui `npm run build` e otterrai una build pulita di Tailwind CSS.

🙋‍♀️ Se ti serve aiuto, fai pure una domanda nelle [GitHub Discussions](https://github.com/nunocoracao/blowfish/discussions).
