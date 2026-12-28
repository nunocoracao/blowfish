---
title: "Shortcodes: Layout"
weight: 61
draft: false
description: "Fisarmoniche, schede, passaggi, timeline, pulsanti ed elenchi di articoli."
featureimage: "images/v3/shortcodes-layout.jpg"
slug: "shortcodes-layout"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Accordion

`accordion` crea un insieme di pannelli comprimibili. Usa il sotto-shortcode `accordionItem` per definire ogni elemento. Con il parametro `mode` puoi controllare se più elementi possono restare aperti contemporaneamente.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `mode` | **Opzionale.** `collapse` (un solo elemento aperto) o `open` (più elementi aperti). Il valore predefinito è `collapse`. |
| `separated` | **Opzionale.** `true` per mostrare ogni elemento come scheda separata. Il valore predefinito è `false` (elenco unito). |
<!-- prettier-ignore-end -->

Parametri di `accordionItem`:

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `title` | **Obbligatorio.** Titolo mostrato nell'intestazione dell'elemento. |
| `open` | **Opzionale.** Imposta `true` per avere l'elemento aperto per impostazione predefinita. |
| `header` | **Opzionale.** Alias di `title`, mantenuto per compatibilità con altri shortcode. |
| `icon` | **Opzionale.** Nome dell'icona da mostrare prima del titolo. |
| `align` | **Opzionale.** Allineamento del testo nell'elemento: `left`, `center`, `right` |
<!-- prettier-ignore-end -->

**Esempio 1: `mode="open"` (più elementi possono restare aperti) + `separated=true`**

```md
{{</* accordion mode="open" separated=true */>}}
  {{</* accordionItem title="Esempio Markdown" icon="code" open=true */>}}
  Questo elemento mostra il rendering del Markdown:
  - **Testo in grassetto**
  - Elenchi
  - `codice in linea`
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Esempio di shortcode" md=false */>}}
  Questo elemento mostra il rendering degli shortcode con <code>md=false</code>:
  
  {{</* alert */>}}Questo è un avviso in linea.{{</* /alert */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="open" separated=true >}}
  {{< accordionItem title="Esempio Markdown" icon="code" open=true >}}
  Questo elemento mostra il rendering del Markdown:
  - **Testo in grassetto**
  - Elenchi
  - `codice in linea`
  {{< /accordionItem >}}

  {{< accordionItem title="Esempio di shortcode" md=false >}}
  Questo elemento mostra il rendering degli shortcode con <code>md=false</code>:
  
  {{< alert >}}Questo è un avviso in linea.{{< /alert >}}
  {{< /accordionItem >}}
{{< /accordion >}}

**Esempio 2: `mode="collapse"` (un solo elemento aperto alla volta)**

```md
{{</* accordion mode="collapse" */>}}
  {{</* accordionItem title="Primo elemento" open=true */>}}
  Questo elemento usa Markdown con un breve elenco:
  1. Uno
  2. Due
  3. Tre
  {{</* /accordionItem */>}}

  {{</* accordionItem title="Secondo elemento" md=false */>}}
  Questo elemento include un altro shortcode:
  {{</* badge */>}}Suggerimento{{</* /badge */>}}
  {{</* /accordionItem */>}}
{{</* /accordion */>}}
```

{{< accordion mode="collapse" >}}
  {{< accordionItem title="Primo elemento" open=true >}}
  Questo elemento usa Markdown con un breve elenco:
  1. Uno
  2. Due
  3. Tre
  {{< /accordionItem >}}

  {{< accordionItem title="Secondo elemento" md=false >}}
  Questo elemento include un altro shortcode:
  {{< badge >}}Suggerimento{{< /badge >}}
  {{< /accordionItem >}}
{{< /accordion >}}

## Article

`Article` incorpora un singolo articolo in un file Markdown. Il `link` deve essere il `.RelPermalink` del file da incorporare. Nota che lo shortcode non mostra nulla se fa riferimento alla pagina che lo contiene. _Nota: se il tuo sito si trova in una sottocartella (ad es. /blowfish/), puoi omettere quel percorso dal link._

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `link` | **Obbligatorio.** Il `.RelPermalink` dell'articolo di destinazione. |
| `showSummary` | **Opzionale.** Valore booleano che indica se mostrare il riepilogo dell'articolo. Se non è impostato, viene usata la configurazione predefinita del sito. |
| `compactSummary` | **Opzionale.** Valore booleano che indica se mostrare il riepilogo in modalità compatta. Il valore predefinito è false. |
<!-- prettier-ignore-end -->

**Esempio:**

```md
{{</* article link="/docs/welcome/" showSummary=true compactSummary=true */>}}
```

{{< article link="/docs/welcome/" showSummary=true compactSummary=true >}}

## Button

`button` mostra un pulsante stilizzato che può essere usato per mettere in evidenza un'azione principale. Ha quattro variabili opzionali: `pageRef`, `href`, `target` e `rel`. `pageRef` risolve un riferimento a una pagina interna usando il contesto della pagina corrente e produce un URL che tiene conto della lingua e della barra finale, coerente con i menu di navigazione del tema. `href` accetta qualsiasi URL o percorso. Se sono impostati entrambi, `pageRef` ha la precedenza.

**Esempio:**

```md
{{</* button href="#button" target="_self" */>}}
Invito all'azione
{{</* /button */>}}
```

{{< button href="#button" target="_self" >}}
Invito all'azione
{{< /button >}}

**Esempio con `pageRef`:**

```md
{{</* button pageRef="docs/getting-started" */>}}
Inizia ora
{{</* /button */>}}
```

{{< button pageRef="docs/getting-started" >}}
Inizia ora
{{< /button >}}

**Esempio con icona e versione:**

I pulsanti di download possono mostrare un'icona e un badge di versione accanto all'etichetta.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `icon` | **Opzionale.** Nome di un'icona in `assets/icons`, ad es. `download`, `apple` o `microsoft`. |
| `iconPosition` | **Opzionale.** `left` (predefinito) o `right`. |
| `version` | **Opzionale.** Mostra un badge di versione dopo l'etichetta. Un valore fisso come `v1.2.0` viene mostrato così com'è. `latest` viene risolto in fase di build: ultima release di `repo`, poi il suo tag più recente, poi [`release.version`]({{< ref "configuration#release" >}}). Senza `version` non viene mostrato alcun badge. |
| `repo` | **Obbligatorio per `version="latest"`** a meno che `release.version` non sia impostato. URL del repository su GitHub, Codeberg o un altro server Forgejo/Gitea, ad es. `https://github.com/owner/name`. |
<!-- prettier-ignore-end -->

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Download
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Download
{{< /button >}}

## CTA button

Usa `cta` per un invito all'azione chiaro e accessibile nella documentazione, nelle landing page o nei contenuti lunghi.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `url` | URL di destinazione. Il valore predefinito è `#`. |
| `label` | Testo del pulsante. Il valore predefinito è `Learn more` nella lingua del sito. |
| `style` | `primary` (predefinito) o `outline`. |
<!-- prettier-ignore-end -->

```md
{{</* cta url="/docs/installation/" label="Inizia a creare" */>}}
{{</* cta url="/docs/configuration/" label="Esplora la configurazione" style="outline" */>}}
```

{{< cta url="/docs/installation/" label="Inizia a creare" >}}
&nbsp;
{{< cta url="/docs/configuration/" label="Esplora la configurazione" style="outline" >}}

## Feature grid

Crea sezioni di funzionalità curate e responsive senza ripetere il markup di presentazione. Usa `feature-grid` come contenitore, poi aggiungi uno shortcode `feature` per ogni elemento. La griglia ha fino a tre colonne per impostazione predefinita e ne supporta da una a cinque. Ne usa meno quando lo spazio intorno è ridotto.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `columns` | Numero massimo di colonne, opzionale: `1`, `2`, `3` (predefinito), `4` o `5`. Con altri valori viene usato il valore predefinito `3`. |
| `icon` | Nome dell'icona della funzionalità. Il valore predefinito è `wand-magic-sparkles`. |
| `title` | Titolo della funzionalità. Supporta Markdown. |
| `url` | Destinazione opzionale del link della funzionalità. |
| `label` | Etichetta del link. Il valore predefinito è `Learn more` nella lingua del sito. |
<!-- prettier-ignore-end -->

**Esempio:**

```md
{{</* feature-grid columns="3" */>}}
{{</* feature icon="wand-magic-sparkles" title="Rendilo tuo" url="/docs/configuration/" */>}}
Parti da impostazioni predefinite ben studiate, poi regola ogni dettaglio importante.
{{</* /feature */>}}
{{</* feature icon="file-lines" title="Pubblica più in fretta" url="/docs/shortcodes/" label="Sfoglia gli shortcode" */>}}
Componi contenuti ricchi con piccoli blocchi riutilizzabili.
{{</* /feature */>}}
{{</* feature icon="heart" title="Pensato per le persone" */>}}
Impostazioni predefinite accessibili, layout responsive e modalità scura inclusi.
{{</* /feature */>}}
{{</* /feature-grid */>}}
```

{{< feature-grid >}}
{{< feature icon="wand-magic-sparkles" title="Rendilo tuo" url="/docs/configuration/" >}}
Parti da impostazioni predefinite ben studiate, poi regola ogni dettaglio importante.
{{< /feature >}}
{{< feature icon="file-lines" title="Pubblica più in fretta" url="/docs/shortcodes/" label="Sfoglia gli shortcode" >}}
Componi contenuti ricchi con piccoli blocchi riutilizzabili.
{{< /feature >}}
{{< feature icon="heart" title="Pensato per le persone" >}}
Impostazioni predefinite accessibili, layout responsive e modalità scura inclusi.
{{< /feature >}}
{{< /feature-grid >}}

## List

`List` mostra un elenco di articoli recenti. Questo shortcode richiede un valore limite per delimitare l'elenco. Supporta inoltre `where` e `value` per filtrare gli articoli in base ai loro parametri. Nota che lo shortcode non mostra la pagina che lo contiene, ma la conta nel valore limite.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `limit` | **Obbligatorio.** Il numero di articoli recenti da mostrare. |
| `title` | Titolo opzionale dell'elenco, il valore predefinito è `Recent` |
| `cardView` | Vista a schede opzionale per l'elenco, il valore predefinito è `false` |
| `where` | La variabile da usare per la query degli articoli, ad es. `Type` |
| `value` | Il valore che deve corrispondere al parametro definito in `where` per la query degli articoli, ad es. per `where` == `Type` un valore valido potrebbe essere `sample` |

{{< alert >}}
I valori `where` e `value` vengono usati nella query `where .Site.RegularPages $where $value` nel codice dello shortcode. Consulta la [documentazione di Hugo](https://gohugo.io/methods/page/) per scoprire quali parametri sono disponibili.
{{</ alert >}}

<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* list limit=2 */>}}
```

{{< list limit=2 >}}

**Esempio 2:**

```md
{{</* list title="Esempi" cardView=true limit=6 where="Type" value="sample" */>}}
```

{{< list title="Esempi" cardView=true limit=6 where="Type" value="sample">}}

## Stats

Usa `stats` e `stat` per presentare metriche concise e significative in una griglia responsive. La griglia usa fino a tre colonne, o fino a quattro con `columns="4"`, a seconda dello spazio intorno.

```md
{{</* stats */>}}
{{</* stat value="40+" label="Shortcode" */>}}Componi pagine senza template su misura.{{</* /stat */>}}
{{</* stat value="100%" label="Portabile" */>}}Mantieni i tuoi contenuti in Markdown.{{</* /stat */>}}
{{</* stat value="0" label="Plugin richiesti" */>}}Inizia con Hugo e Blowfish.{{</* /stat */>}}
{{</* /stats */>}}
```

{{< stats >}}
{{< stat value="40+" label="Shortcode" >}}Componi pagine senza template su misura.{{< /stat >}}
{{< stat value="100%" label="Portabile" >}}Mantieni i tuoi contenuti in Markdown.{{< /stat >}}
{{< stat value="0" label="Plugin richiesti" >}}Inizia con Hugo e Blowfish.{{< /stat >}}
{{< /stats >}}

## Steps

Usa `steps` e `step` per onboarding, processi, roadmap e tutorial.

```md
{{</* steps */>}}
{{</* step number="1" title="Configura il tema" */>}}Scegli una combinazione di colori e un layout per la homepage.{{</* /step */>}}
{{</* step number="2" title="Scrivi i tuoi contenuti" */>}}Usa Markdown standard e shortcode.{{</* /step */>}}
{{</* /steps */>}}
```

{{< steps >}}
{{< step number="1" title="Configura il tema" >}}Scegli una combinazione di colori e un layout per la homepage.{{< /step >}}
{{< step number="2" title="Scrivi i tuoi contenuti" >}}Usa Markdown standard e shortcode.{{< /step >}}
{{< /steps >}}

## Tabs

Lo shortcode `tabs` si usa di solito per presentare diverse varianti di un determinato passaggio. Ad esempio, può mostrare come installare VS Code su piattaforme diverse.

| Parametro | Descrizione |
| --- | --- |
| `group` | **Opzionale.** Nome del gruppo. Tutte le schede con lo stesso gruppo cambiano insieme. |
| `default` | **Opzionale.** Etichetta della scheda attiva all'inizio. Senza valore è la prima. |
| `label` | **Obbligatorio.** Il testo della scheda. |
| `icon` | **Opzionale.** Nome dell'icona prima dell'etichetta. |
| `md` | **Opzionale.** Elabora il contenuto come Markdown (predefinito `true`). Usa `md=false` se il contenuto è già HTML. |

**Esempio 1: uso di base**

`````md
{{</* tabs */>}}

    {{</* tab label="Windows" */>}}
    Installa con Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    oppure installa con WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{</* /tab */>}}

    {{</* tab label="macOS" */>}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{</* /tab */>}}

    {{</* tab label="Linux" */>}}
    {{</* alert */>}}Consulta la [documentazione](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{</* /alert */>}}
    {{</* /tab */>}}

{{</* /tabs */>}}
`````

**Risultato**

{{< tabs >}}

    {{< tab label="Windows" >}}
    Installa con Chocolatey:

    ```pwsh
    choco install vscode.install
    ```

    oppure installa con WinGet

    ```pwsh
    winget install -e --id Microsoft.VisualStudioCode
    ```
    {{< /tab >}}

    {{< tab label="macOS" >}}
    ```bash
    brew install --cask visual-studio-code
    ```
    {{< /tab >}}

    {{< tab label="Linux" >}}
    {{< alert >}}Consulta la [documentazione](https://code.visualstudio.com/docs/setup/linux#_install-vs-code-on-linux).{{< /alert >}}
    {{< /tab >}}

{{< /tabs >}}

Gli shortcode annidati sono supportati con il comportamento Markdown predefinito. Ad esempio, un accordion può stare dentro una scheda senza che l'HTML generato venga renderizzato una seconda volta come Markdown:

`````md
{{</* tabs */>}}
{{</* tab label="Dettagli" */>}}
{{</* accordion mode="open" */>}}
{{</* accordionItem title="Che cosa è incluso?" */>}}
- Comportamento responsive
- Markup accessibile
{{</* /accordionItem */>}}
{{</* /accordion */>}}
{{</* /tab */>}}
{{</* /tabs */>}}
`````

{{< tabs >}}
{{< tab label="Dettagli" >}}
{{< accordion mode="open" >}}
{{< accordionItem title="Che cosa è incluso?" >}}
- Comportamento responsive
- Markup accessibile
{{< /accordionItem >}}
{{< /accordion >}}
{{< /tab >}}
{{< /tabs >}}

**Esempio 2: con gruppo, scheda predefinita e icona**

`````md
{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    console.log("Hello");
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    print("Hello")
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    fmt.Println("Hello")
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}

{{</* tabs group="lang" default="Python" */>}}
    {{</* tab label="JavaScript" icon="code" */>}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{</* /tab */>}}

    {{</* tab label="Python" icon="sun" */>}}
    ```python
    def add(a, b): return a + b
    ```
    {{</* /tab */>}}

    {{</* tab label="Go" icon="moon" */>}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{</* /tab */>}}
{{</* /tabs */>}}
`````

**Risultato**

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    console.log("Hello");
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    print("Hello")
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    fmt.Println("Hello")
    ```
    {{< /tab >}}
{{< /tabs >}}

{{< tabs group="lang" default="Python" >}}
    {{< tab label="JavaScript" icon="code" >}}
    ```javascript
    const add = (a, b) => a + b;
    ```
    {{< /tab >}}

    {{< tab label="Python" icon="sun" >}}
    ```python
    def add(a, b): return a + b
    ```
    {{< /tab >}}

    {{< tab label="Go" icon="moon" >}}
    ```go
    func add(a, b int) int { return a + b }
    ```
    {{< /tab >}}
{{< /tabs >}}

In questo esempio entrambi i gruppi di schede condividono lo stesso parametro `group="lang"`, quindi un clic su una scheda sincronizza entrambi i gruppi. Il parametro `default="Python"` rende Python la scheda attiva all'inizio, e `icon="code"` aggiunge un'icona prima dell'etichetta.

## Timeline

`timeline` crea una linea temporale visiva utilizzabile in diversi casi, ad es. esperienze professionali o i traguardi di un progetto. Lo shortcode `timeline` si basa sul sotto-shortcode `timelineItem` per definire ogni elemento della linea temporale principale. Ogni elemento può avere le seguenti proprietà.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `md` | renderizza il contenuto come Markdown (true/false) |
| `icon` | l'icona da usare nella grafica della linea temporale |
| `header` | intestazione di ogni voce |
| `badge` | testo da inserire nel badge in alto a destra |
| `subheader` | sottotitolo della voce |

<!-- prettier-ignore-end -->

**Esempio:**

```md
{{</* timeline */>}}

{{</* timelineItem icon="github" header="intestazione" badge="badge di prova" subheader="sottotitolo" */>}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus. 
{{</* /timelineItem */>}}


{{</* timelineItem icon="code" header="Un'altra intestazione fantastica" badge="data - oggi" subheader="Sottotitolo fantastico" */>}}
Con codice HTML
<ul>
  <li>Caffè</li>
  <li>Tè</li>
  <li>Latte</li>
</ul>
{{</* /timelineItem */>}}

{{</* timelineItem icon="star" header="Shortcode" badge="FANTASTICO" */>}}
Con altri shortcode
{{</* gallery */>}}
  <img src="gallery/01.jpg" class="grid-w33" />
  <img src="gallery/02.jpg" class="grid-w33" />
  <img src="gallery/03.jpg" class="grid-w33" />
{{</* /gallery */>}}
{{</* /timelineItem */>}}

{{</* timelineItem icon="code" header="Un'altra intestazione fantastica"*/>}}
{{</* github repo="nunocoracao/blowfish" */>}}
{{</* /timelineItem */>}}

{{</* /timeline */>}}
```

{{< timeline >}}

{{< timelineItem icon="github" header="intestazione" badge="badge di prova" subheader="sottotitolo" >}}
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus non magna ex. Donec sollicitudin ut lorem quis lobortis. Nam ac ipsum libero. Sed a ex eget ipsum tincidunt venenatis quis sed nisl. Pellentesque sed urna vel odio consequat tincidunt id ut purus. Nam sollicitudin est sed dui interdum rhoncus.
{{</ timelineItem >}}

{{< timelineItem icon="code" header="Un'altra intestazione fantastica" badge="data - oggi" subheader="Sottotitolo fantastico">}}
Con codice HTML
<ul>
  <li>Caffè</li>
  <li>Tè</li>
  <li>Latte</li>
</ul>
{{</ timelineItem >}}

{{< timelineItem icon="star" header="Shortcode" badge="FANTASTICO" >}}
Con altri shortcode
{{< gallery >}}
  <img alt="" src="gallery/01.jpg" class="grid-w33" />
  <img alt="" src="gallery/02.jpg" class="grid-w33" />
  <img alt="" src="gallery/03.jpg" class="grid-w33" />
{{< /gallery >}}
{{</ timelineItem >}}
{{< timelineItem icon="code" header="Un'altra intestazione fantastica">}}
{{< github repo="nunocoracao/blowfish" >}}
{{</ timelineItem >}}
{{</ timeline >}}
