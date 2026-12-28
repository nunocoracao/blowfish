---
title: "Shortcodes: Testo e avvisi"
weight: 62
draft: false
description: "Avvisi, badge, icone, note a margine e altri stili di testo."
featureimage: "images/v3/shortcodes-text.jpg"
slug: "shortcodes-text"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Admonition

Le admonition permettono di inserire nei contenuti riquadri che catturano l'attenzione.

Le admonition hanno uno scopo simile allo shortcode `alert`, ma sono implementate tramite i render hook di Hugo. La differenza principale è la sintassi: le admonition usano la sintassi Markdown, che le rende più portabili tra piattaforme diverse, mentre gli shortcode sono specifici di Hugo. La sintassi somiglia a quella degli avvisi di GitHub:

```md
> [!TIP]
> Un'admonition di tipo Tip.

> [!TIP]+ Titolo personalizzato + icona personalizzata
> Un'admonition comprimibile con titolo personalizzato.
{icon="twitter"}
```

> [!TIP]
> Un'admonition di tipo Tip.

> [!TIP]+ Titolo personalizzato + icona personalizzata
> Un'admonition comprimibile con titolo personalizzato.
{icon="twitter"}

Il segno (`+` o `-`) è facoltativo e controlla se l'admonition è compressa o meno. Nota che questo segno è compatibile solo con Obsidian.

> [!INFO]- Tipi supportati
> I tipi di admonition validi comprendono i [tipi di avviso di GitHub](https://github.blog/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/) e i [tipi di callout di Obsidian](https://help.obsidian.md/callouts). I tipi non distinguono tra maiuscole e minuscole.
>
> **Tipi di GitHub:** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`  
> **Tipi di Obsidian:** `note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`

> [!INFO]- Personalizzare le admonition
> Consulta la [guida alla personalizzazione delle admonition](https://github.com/nunocoracao/blowfish/blob/main/layouts/_default/_markup/render-blockquote.html).

## Alert

`alert` mostra il suo contenuto come un riquadro di messaggio stilizzato all'interno dell'articolo. È utile per attirare l'attenzione su informazioni importanti che il lettore non deve perdersi.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `icon` | **Opzionale.** L'icona da mostrare sul lato sinistro.<br>**Predefinito:** `triangle-exclamation` (consulta lo [shortcode icon](#icon) per maggiori dettagli sull'uso delle icone). |
| `iconColor` | **Opzionale.** Il colore dell'icona in stile CSS di base.<br>Può essere un valore esadecimale (`#FFFFFF`) o il nome di un colore (`white`).<br>Per impostazione predefinita dipende dal tema di colori in uso. |
| `cardColor` | **Opzionale.** Il colore di sfondo del riquadro in stile CSS di base.<br>Può essere un valore esadecimale (`#FFFFFF`) o il nome di un colore (`white`).<br>Per impostazione predefinita dipende dal tema di colori in uso. |
| `textColor` | **Opzionale.** Il colore del testo in stile CSS di base.<br>Può essere un valore esadecimale (`#FFFFFF`) o il nome di un colore (`white`).<br>Per impostazione predefinita dipende dal tema di colori in uso. |
<!-- prettier-ignore-end -->

Il contenuto è scritto in Markdown, quindi puoi formattarlo come preferisci.

**Esempio 1:** Senza parametri

```md
{{</* alert */>}}
**Attenzione!** Questa azione è distruttiva!
{{</* /alert */>}}
```

{{< alert >}}
**Attenzione!** Questa azione è distruttiva!
{{< /alert >}}

**Esempio 2:** Parametro senza nome

```md
{{</* alert "twitter" */>}}
Non dimenticare di [seguirmi](https://twitter.com/nunocoracao) su Twitter.
{{</* /alert */>}}
```

{{< alert "twitter" >}}
Non dimenticare di [seguirmi](https://twitter.com/nunocoracao) su Twitter.
{{< /alert >}}

**Esempio 3:** Parametri con nome

```md
{{</* alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" */>}}
Questo è un errore!
{{</* /alert */>}}
```

{{< alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" >}}
Questo è un errore!
{{< /alert >}}

## Badge

`badge` mostra un badge stilizzato, utile per visualizzare metadati.

**Esempio:**

```md
{{</* badge */>}}
Nuovo articolo!
{{</* /badge */>}}
```

{{< badge >}}
Nuovo articolo!
{{< /badge >}}

## Email

Crea un link mailto offuscato:

```md
{{</* email email="mailto:hello@test.com" text="testo" subject="Risposta a un articolo fantastico" */>}}
```

{{< email email="mailto:hello@test.com" text="testo" subject="Risposta a un articolo fantastico" >}}

## Icon

`icon` mostra un'icona SVG e accetta come unico parametro il nome dell'icona. L'icona viene ridimensionata in base alla dimensione del testo corrente.

**Esempio:**

```md
{{</* icon "github" */>}}
```

**Risultato:** {{< icon "github" >}}

Le icone vengono inserite tramite le pipeline di Hugo, il che le rende molto flessibili. Blowfish include diverse icone integrate per social, link e altri scopi. Consulta la pagina degli [esempi di icone]({{< ref "samples/icons" >}}) per l'elenco completo delle icone supportate.

Puoi aggiungere icone personalizzate inserendo i tuoi file nella directory `assets/icons/` del progetto. L'icona può poi essere richiamata nello shortcode usando il nome del file SVG senza l'estensione `.svg`.

Le icone possono essere usate anche nei partial richiamando il [partial icon]({{< ref "partials#icon" >}}).

## Keyword

Il componente `keyword` serve a evidenziare visivamente parole o frasi importanti, ad es. competenze professionali. Lo shortcode `keywordList` permette di raggruppare più elementi `keyword`. Ogni elemento può avere le seguenti proprietà.

<!-- prettier-ignore-start -->
| Parametro | Descrizione                                   |
| --------- | --------------------------------------------- |
| `icon`    | Icona opzionale da usare nella parola chiave |
<!-- prettier-ignore-end -->

Il contenuto è scritto in Markdown, quindi puoi formattarlo come preferisci.

**Esempio 1:**

```md
{{</* keyword */>}} Competenza *super* {{</* /keyword */>}}
```

{{< keyword >}} Competenza *super* {{< /keyword >}}

**Esempio 2:**

```md
{{</* keywordList */>}}
{{</* keyword icon="github" */>}} Lorem ipsum dolor. {{</* /keyword */>}}
{{</* keyword icon="code" */>}} Competenza **importante** {{</* /keyword */>}}
{{</* /keywordList */>}}

{{</* keyword */>}} Competenza *singola* {{</* /keyword */>}}
```

{{< keywordList >}}
{{< keyword icon="github" >}} Lorem ipsum dolor {{< /keyword >}}
{{< keyword icon="code" >}} Competenza **importante** {{< /keyword >}}
{{< /keywordList >}}
{{< keyword >}} Competenza *singola* {{< /keyword >}}

## Lead

`lead` serve a dare risalto all'inizio di un articolo. Può essere usato per dare stile a un'introduzione o per mettere in evidenza un'informazione importante. Basta racchiudere un qualsiasi contenuto Markdown nello shortcode `lead`.

**Esempio:**

```md
{{</* lead */>}}
Quando la vita ti dà limoni, fai una limonata.
{{</* /lead */>}}
```

{{< lead >}}
Quando la vita ti dà limoni, fai una limonata.
{{< /lead >}}

## LTR/RTL

`ltr` e `rtl` permettono di combinare contenuti con direzioni diverse. Molti utenti di lingue RTL vogliono includere parti di contenuto in LTR. Questi shortcode lo consentono e, usando `%` come delimitatore più esterno [negli shortcode di Hugo](https://gohugo.io/content-management/shortcodes/#shortcodes-with-markdown), il Markdown al loro interno viene renderizzato normalmente.

**Esempio:**

```md
- Questo è un elenco Markdown.
- Per impostazione predefinita la direzione è LTR
{{%/* rtl */%}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{%/* /rtl */%}}
```

- Questo è un elenco Markdown.
- Per impostazione predefinita la direzione è LTR
{{% rtl %}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{% /rtl %}}

## Sidenote

`sidenote` mette una nota dietro un piccolo pulsante nel testo. Si apre e si chiude senza JavaScript, funziona con la tastiera e viene stampata tra parentesi.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `label` | Testo del pulsante, `+` per impostazione predefinita |
<!-- prettier-ignore-end -->

**Esempio:**

```md
La ricetta è più antica di quanto sembri{{</* sidenote */>}}Apparve per la prima volta in un ricettario del *1747*.{{</* /sidenote */>}} e funziona ancora.
```

La ricetta è più antica di quanto sembri{{< sidenote >}}Apparve per la prima volta in un ricettario del *1747*.{{< /sidenote >}} e funziona ancora.

## Swatches

`swatches` mostra fino a tre colori diversi per presentare elementi cromatici come una palette. Lo shortcode riceve il codice `HEX` di ogni colore e crea i relativi elementi visivi.

**Esempio:**

```md
{{</* swatches "#64748b" "#3b82f6" "#06b6d4" */>}}
```

**Risultato:**
{{< swatches "#64748b" "#3b82f6" "#06b6d4" >}}

## TypeIt

[TypeIt](https://www.typeitjs.com) è lo strumento JavaScript più versatile del pianeta per creare effetti macchina da scrivere. Con una configurazione semplice permette di digitare una o più stringhe che vanno a capo, si cancellano e si sostituiscono a vicenda, e gestisce anche stringhe che contengono HTML complesso.

Blowfish implementa un sottoinsieme delle funzionalità di TypeIt tramite uno `shortcode`. Scrivi il testo all'interno dello shortcode `typeit` e usa i seguenti parametri per configurare il comportamento desiderato.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `tag` | [String] Tag `html` da usare per renderizzare le stringhe. |
| `classList` | [String] Elenco di classi `css` da applicare all'elemento `html`. |
| `initialString` | [String] Stringa iniziale che appare già scritta e che verrà sostituita. |
| `speed` | [number] Velocità di digitazione, misurata in millisecondi tra un passaggio e l'altro. |
| `lifeLike` | [boolean] Rende irregolare il ritmo di digitazione, come se scrivesse una persona reale. |
| `startDelay` | [number] Tempo di attesa prima che il plugin inizi a digitare dopo l'inizializzazione. |
| `breakLines` | [boolean] Indica se più stringhe vengono mostrate una sopra l'altra (true) o se vengono cancellate e sostituite l'una dall'altra (false). |
| `waitUntilVisible` | [boolean] Determina se l'istanza parte al caricamento o solo quando l'elemento diventa visibile nel viewport. Il valore predefinito è `true` |
| `loop` | [boolean] Indica se le stringhe si ripetono in ciclo continuo una volta completate |

<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* typeit */>}}
Lorem ipsum dolor sit amet 
{{</* /typeit */>}}
```

{{< typeit >}}
Lorem ipsum dolor sit amet
{{< /typeit >}}

**Esempio 2:**

```md
{{</* typeit 
  tag=h1
  lifeLike=true
*/>}}
Lorem ipsum dolor sit amet, 
consectetur adipiscing elit. 
{{</* /typeit */>}}
```

{{< typeit
  tag=h1
  lifeLike=true
>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{< /typeit >}}

**Esempio 3:**

```md
{{</* typeit 
  tag=h3
  speed=50
  breakLines=false
  loop=true
*/>}}
"Frankly, my dear, I don't give a damn." Gone with the Wind (1939)
"I'm gonna make him an offer he can't refuse." The Godfather (1972)
"Toto, I've a feeling we're not in Kansas anymore." The Wizard of Oz (1939)
{{</* /typeit */>}}
```

{{< typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
>}}
"Frankly, my dear, I don't give a damn." Gone with the Wind (1939)
"I'm gonna make him an offer he can't refuse." The Godfather (1972)
"Toto, I've a feeling we're not in Kansas anymore." The Wizard of Oz (1939)
{{< /typeit >}}
