---
title: "Esempi di contenuti"
featureimage: "images/v3/content-examples.png"
weight: 110
draft: false
description: "Esempi pratici di contenuti per il tuo sito Blowfish."
slug: "content-examples"
tags: ["content", "example"]
series: ["Documentazione"]
series_order: 12
---

Se hai letto la documentazione in ordine, ora dovresti conoscere tutte le funzionalità e le configurazioni disponibili in Blowfish. Questa pagina mette tutto insieme e offre alcuni esempi pratici da usare nel tuo progetto Hugo.

{{< alert >}}
**Suggerimento:** se sei nuovo su Hugo, leggi la [documentazione ufficiale](https://gohugo.io/content-management/page-bundles/) per capire meglio i concetti di page bundle e di risorse.
{{< /alert >}}

Tutti gli esempi di questa pagina si possono adattare a situazioni diverse. Speriamo che ti diano qualche idea su come impostare i vari contenuti del tuo progetto.

## Pagine branch

In Hugo i page bundle di tipo branch comprendono elementi come la homepage, gli elenchi delle sezioni e le pagine delle tassonomie. La cosa importante da ricordare è che il nome del file per questo tipo di contenuto è **`_index.md`**.

Blowfish rispetta i parametri del front matter indicati nelle pagine branch, che sostituiscono le impostazioni predefinite per quella pagina. Per esempio, il parametro `title` in una pagina branch permette di sostituire il titolo della pagina.

### Homepage

|              |                      |
| ------------ | -------------------- |
| **Layout:**  | `layouts/index.html` |
| **Contenuto:** | `content/_index.md`  |

La homepage di Blowfish è speciale, perché il suo design generale dipende dal parametro di configurazione del layout della homepage. Puoi saperne di più nella sezione [Layout della homepage]({{< ref "homepage-layout" >}}).

Se vuoi aggiungere contenuti personalizzati a questa pagina, ti basta creare un file `content/_index.md`. Tutto ciò che contiene verrà incluso nella homepage.

**Esempio:**

```yaml
---
title: "Benvenuto in Blowfish!"
description: "Questa è una demo che mostra come aggiungere contenuti alla homepage."
---
Benvenuto nel mio sito web! Sono davvero felice che tu sia passato di qui.
```

_Questo esempio imposta un titolo personalizzato e aggiunge del testo al corpo della pagina. Puoi usare qualsiasi testo in formato Markdown, compresi shortcode, immagini e link._

### Pagine elenco

|              |                              |
| ------------ | ---------------------------- |
| **Layout:**  | `layouts/_default/list.html` |
| **Contenuto:** | `content/../_index.md`       |

Le pagine elenco raggruppano tutte le pagine di una sezione e permettono ai visitatori di raggiungerle. Un blog o un portfolio sono esempi di pagine elenco, perché raccolgono articoli o progetti.

Per creare una pagina elenco basta creare una sottocartella nella cartella content. Per esempio, per una sezione "Progetti" creeresti `content/projects/`. Poi crea un file Markdown per ogni progetto.

La pagina elenco viene generata automaticamente, ma per personalizzarne il contenuto dovresti creare anche una pagina `_index.md` in questa nuova cartella.

```shell
.
└── content
    └── projects
        ├── _index.md          # /projects
        ├── first-project.md   # /projects/first-project
        └── another-project
            ├── index.md       # /projects/another-project
            └── project.jpg
```

Hugo genererà di conseguenza gli URL delle pagine nella cartella projects.

Proprio come per la homepage, il contenuto del file `_index.md` compare nell'elenco generato. Sotto il contenuto, Blowfish elenca poi le pagine della sezione.

**Esempio:**

```yaml
---
title: "Progetti"
description: "Scopri alcuni dei miei progetti."
cascade:
  showReadingTime: false
---
Questa sezione contiene tutti i miei progetti attuali.
```

_In questo esempio, il parametro speciale `cascade` nasconde il tempo di lettura in tutte le sottopagine della sezione. Così nessuna pagina di progetto lo mostrerà. È un ottimo modo per sostituire i parametri predefiniti del tema in un'intera sezione senza doverli ripetere in ogni pagina._

La [sezione degli esempi]({{< ref "samples" >}}) di questo sito è un esempio di pagina elenco.

### Pagine delle tassonomie

|                  |                                  |
| ---------------- | -------------------------------- |
| **Layout dell'elenco:** | `layouts/_default/taxonomy.html` |
| **Layout del termine:** | `layouts/_default/term.html`     |
| **Contenuto:**     | `content/../_index.md`           |

Le pagine delle tassonomie sono di due tipi: elenchi e termini. Gli elenchi mostrano tutti i termini di una tassonomia, mentre i termini mostrano le pagine collegate a un dato termine.

La terminologia può confondere un po', quindi vediamo un esempio con una tassonomia chiamata `animals`.

Prima di tutto, per usare le tassonomie in Hugo bisogna configurarle. Si fa creando un file di configurazione `config/_default/taxonomies.toml` e definendo il nome della tassonomia.

```toml
# config/_default/taxonomies.toml

animal = "animals"
```

Hugo si aspetta che le tassonomie siano indicate con la forma singolare e plurale, quindi per creare la nostra tassonomia di esempio scriviamo che il singolare `animal` corrisponde al plurale `animals`.

Ora che la tassonomia `animals` esiste, va aggiunta ai singoli contenuti. Basta inserirla nel front matter:

```yaml
---
title: "Nella tana del leone"
description: "Questa settimana impariamo qualcosa sui leoni."
animals: ["lion", "cat"]
---
```

Abbiamo così creato due _termini_ nella tassonomia `animals`: `lion` e `cat`.

Anche se a questo punto non è evidente, Hugo ora genera le pagine dell'elenco e dei termini per la nuova tassonomia. Per impostazione predefinita, l'elenco si trova in `/animals/` e le pagine dei termini in `/animals/lion/` e `/animals/cat/`.

La pagina elenco mostra tutti i termini della tassonomia. In questo esempio, aprendo `/animals/` vedrai una pagina con i link "lion" e "cat", che portano i visitatori alle pagine dei singoli termini.

Le pagine dei termini elencano tutte le pagine associate a quel termine. Questi elenchi sono in sostanza uguali alle normali [pagine elenco](#pagine-elenco) e si comportano più o meno allo stesso modo.

Per aggiungere contenuti personalizzati alle pagine delle tassonomie, crea dei file `_index.md` nella cartella content usando il nome della tassonomia come nome della sottocartella.

```shell
.
└── content
    └── animals
        ├── _index.md       # /animals
        └── lion
            └── _index.md   # /animals/lion
```

Tutto ciò che si trova in questi file comparirà nelle pagine generate per la tassonomia. Come per gli altri contenuti, puoi usare le variabili del front matter per sostituire i valori predefiniti. Potresti così avere un tag chiamato `lion` ma sostituire il `title` con "Leone".

Per vedere il risultato dal vivo, guarda l'[elenco della tassonomia dei tag]({{< ref "tags" >}}) di questo sito.

## Pagine leaf

|                           |                                 |
| ------------------------- | ------------------------------- |
| **Layout:**               | `layouts/_default/single.html`  |
| **Contenuto (file singolo):** | `content/../page-name.md`       |
| **Contenuto (bundle):**    | `content/../page-name/index.md` |

In Hugo le pagine leaf sono in pratica le normali pagine di contenuto. Sono definite come pagine che non contengono sottopagine. Può trattarsi, per esempio, di una pagina di presentazione o di un singolo articolo nella sezione blog del sito.

La cosa più importante da ricordare è che, a differenza delle pagine branch, le pagine leaf devono chiamarsi `index.md`, _senza_ trattino basso. Le pagine leaf sono speciali anche perché si possono raggruppare al primo livello della sezione, ognuna con un nome univoco.

```shell
.
└── content
    └── blog
        ├── first-post.md     # /blog/first-post
        ├── second-post.md    # /blog/second-post
        └── third-post
            ├── index.md      # /blog/third-post
            └── image.jpg
```

Se una pagina include degli asset, come un'immagine, usa un page bundle. Per crearlo, fai una sottocartella con un file `index.md`. È importante tenere gli asset insieme al contenuto in una cartella propria, perché molti shortcode e altre parti del tema danno per scontato che le risorse si trovino accanto alle pagine.

**Esempio:**

```yaml
---
title: "Il mio primo articolo"
date: 2022-01-25
description: "Benvenuto nel mio blog!"
summary: "Scopri di più su di me e sul perché inizio questo blog."
tags: ["welcome", "new", "about", "first"]
---
_Questo_ è il contenuto del mio articolo.
```

Le pagine leaf hanno molti parametri del [front matter]({{< ref "front-matter" >}}) con cui personalizzare il modo in cui vengono mostrate.

### Link esterni

Blowfish ha una funzione speciale che permette di mostrare link a pagine esterne accanto agli articoli negli elenchi. È utile se hai contenuti su altri siti, come Medium, o articoli di ricerca a cui vuoi rimandare senza copiarne il contenuto nel tuo sito Hugo.

Per creare un articolo con link esterno, bisogna impostare un front matter particolare:

```yaml
---
title: "Il mio articolo su Medium"
date: 2022-01-25
externalUrl: "https://medium.com/"
summary: "Ho scritto un articolo su Medium."
showReadingTime: false
build:
  render: "false"
  list: "local"
---
```

Insieme ai normali parametri del front matter, come `title` e `summary`, il parametro `externalUrl` indica a Blowfish che non si tratta di un articolo comune. I visitatori che scelgono questo articolo vengono portati all'URL indicato qui.

Usiamo inoltre `build`, un parametro speciale del front matter di Hugo, per evitare che venga generata una normale pagina per questo contenuto: non serve, visto che rimandiamo a un URL esterno!

Il tema include un archetipo che semplifica la creazione di questi articoli con link esterno. Basta indicare `-k external` quando crei un nuovo contenuto.

```shell
hugo new -k external posts/my-post.md
```

### Pagine semplici

|                   |                                |
| ----------------- | ------------------------------ |
| **Layout:**       | `layouts/_default/simple.html` |
| **Front Matter:** | `layout: "simple"`             |

Blowfish include anche un layout speciale per le pagine semplici. È un template a larghezza piena che inserisce il contenuto Markdown nella pagina senza funzioni particolari del tema.

Le uniche funzioni disponibili nel layout semplice sono i breadcrumb e i link di condivisione. Puoi comunque controllarne il comportamento con le normali variabili del [front matter]({{< ref "front-matter" >}}) della pagina.

Per attivare il layout semplice in una pagina, aggiungi al front matter la variabile `layout` con il valore `"simple"`:

```yaml
---
title: "La mia landing page"
date: 2022-03-08
layout: "simple"
---
Il contenuto di questa pagina ora occupa tutta la larghezza.
```

## Layout personalizzati

Uno dei vantaggi di Hugo è che rende facile creare layout personalizzati per tutto il sito, per singole sezioni o per singole pagine.

I layout seguono tutte le normali regole dei template di Hugo. Trovi maggiori informazioni nella [documentazione ufficiale di Hugo](https://gohugo.io/templates/introduction/).

### Sovrascrivere i layout predefiniti

Per ognuno dei tipi di contenuto visti sopra è indicato il file di layout usato per generare la pagina. Se crei questo file nel tuo progetto locale, sostituirà il template del tema e potrai quindi personalizzare lo stile predefinito del sito web.

Per esempio, creando un file `layouts/_default/single.html` puoi personalizzare completamente il layout delle pagine leaf.

### Layout personalizzati per le sezioni

È semplice anche creare layout personalizzati per singole sezioni. È utile quando vuoi una sezione che elenchi un certo tipo di contenuto con uno stile particolare.

Vediamo un esempio che crea una pagina "Progetti" personalizzata, che elenca i progetti con un layout speciale.

Per farlo, organizza i contenuti secondo le normali regole di Hugo e crea una sezione per i tuoi progetti. Crea poi un nuovo layout per questa sezione, usando lo stesso nome di cartella del contenuto e aggiungendo un file `list.html`.

```shell
.
└── content
│   └── projects
│       ├── _index.md
│       ├── first-project.md
│       └── second-project.md
└── layouts
    └── projects
        └── list.html
```

Questo file `list.html` sostituisce il template predefinito degli elenchi, ma solo per la sezione `projects`. Prima di vederlo, diamo un'occhiata ai file dei singoli progetti.

```yaml
---
title: "Blowfish"
date: 2021-08-11
icon: "github"
description: "Un tema per Hugo creato con Tailwind CSS."
topics: ["Hugo", "Web", "Tailwind"]
externalUrl: "https://github.com/nunocoracao/blowfish/"
---
```

_In questo esempio assegniamo a ogni progetto alcuni metadati da usare poi nel template dell'elenco. Non c'è contenuto nella pagina, ma nulla ti impedisce di aggiungerlo. Dopotutto il template è tuo!_

Una volta definiti i progetti, possiamo creare un template di elenco che ne mostri i dettagli.

```go
{{ define "main" }}
  <section class="mt-8">
    {{ range .Pages }}
      <article class="pb-6">
        <a class="flex" href="{{ .Params.externalUrl }}">
          <div class="mr-3 text-3xl text-neutral-300">
            <span class="relative inline-block align-text-bottom">
              {{ partial "icon.html" .Params.icon }}
            </span>
          </div>
          <div>
            <h3 class="flex text-xl font-semibold">
              {{ .Title }}
            </h3>
            <p class="text-sm text-neutral-400">
              {{ .Description }}
            </p>
          </div>
        </a>
      </article>
    {{ end }}
  </section>
{{ end }}
```

Anche se è un esempio piuttosto semplice, puoi vedere che scorre tutte le pagine della sezione (cioè ogni progetto) e genera per ciascuna un link HTML con un'icona. I metadati nel front matter di ogni progetto determinano quali informazioni vengono mostrate.

Ricorda che gli stili e le classi necessari devono essere disponibili, e per questo potrebbe servire ricompilare il CSS di Tailwind. Se ne parla più in dettaglio nella sezione [Personalizzazione avanzata]({{< ref "advanced-customisation" >}}).

Quando crei template personalizzati come questo, la cosa più semplice è guardare come funziona il template predefinito di Blowfish e usarlo come guida. Anche la [documentazione di Hugo](https://gohugo.io/templates/introduction/) è un'ottima risorsa per saperne di più sulla creazione dei template.
