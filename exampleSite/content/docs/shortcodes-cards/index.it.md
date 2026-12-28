---
title: "Shortcodes: Schede di link e repository"
weight: 64
draft: false
description: "Schede di anteprima per pagine web e repository."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "docs"]
---

## Ansible Galaxy Card

`ansible` mostra una scheda per una voce di [Ansible Galaxy](https://galaxy.ansible.com/), recuperata in fase di build. Accetta un parametro `role` oppure `collection`, entrambi nel formato `namespace.name`.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `role` | [String] Ruolo Galaxy nel formato `namespace.name`, ad es. `geerlingguy.docker` |
| `collection` | [String] Collezione Galaxy nel formato `namespace.name`, ad es. `community.general` |
<!-- prettier-ignore-end -->

Imposta esattamente uno tra `role` e `collection` per ogni chiamata.

Tutti i valori della scheda vengono recuperati in fase di build tramite `resources.GetRemote` di Hugo. Galaxy non consente richieste cross-origin, quindi la scheda non viene aggiornata nel browser: ricompila il sito per aggiornare i valori.

**Esempio 1: ruolo**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Esempio 2: collezione**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` permette di collegare rapidamente un repository Codeberg tramite l'API di Codeberg, con aggiornamenti in tempo reale di statistiche come stelle e fork.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `repo` | [String] repository Codeberg nel formato `username/repo` |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

`forgejo` permette di collegare rapidamente un repository Forgejo tramite l'API di Forgejo, con aggiornamenti in tempo reale di statistiche come stelle e fork.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `repo` | [String] repository Forgejo nel formato `username/repo` |
| `server` | [String] URL del server, ad es. `https://codeberg.org` |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```

{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea Card

`gitea` permette di collegare rapidamente un repository Gitea tramite l'API di Gitea, con aggiornamenti in tempo reale di statistiche come stelle e fork.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `repo` | [String] repository Gitea nel formato `username/repo` |
| `server` | [String] URL del server, ad es. `https://git.fsfe.org` |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` permette di collegare rapidamente un repository GitHub, mostrando e aggiornando in tempo reale le sue statistiche, come il numero di stelle e di fork.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `repo` | [String] repository GitHub nel formato `username/repo` |
| `showThumbnail` | **Opzionale.** [boolean] Indica se mostrare la miniatura del repository, il valore predefinito è `true` |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` permette di collegare rapidamente un progetto GitLab (il termine con cui GitLab chiama i repository).
Mostra in tempo reale le sue statistiche, come il numero di stelle e di fork.
A differenza di `github`, non può mostrare il linguaggio di programmazione principale di un progetto.
Infine, si può indicare l'URL di un'istanza GitLab personalizzata, purché l'endpoint `api/v4/projects/` sia disponibile, il che rende questo shortcode compatibile con la maggior parte delle installazioni self-hosted o enterprise.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `projectID` | [String] ProjectID numerico di GitLab |
| `baseURL` | [String] URL opzionale dell'istanza GitLab, il valore predefinito è `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Esempio 1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` permette di collegare rapidamente un modello o un dataset di Hugging Face, mostrando informazioni in tempo reale come il numero di like e di download, insieme al tipo e alla descrizione.

| Parametro | Descrizione |
| --- | --- |
| `model` | [String] Modello Hugging Face nel formato `username/model` |
| `dataset` | [String] Dataset Hugging Face nel formato `username/dataset` |

**Nota:** usa il parametro `model` oppure `dataset`, non entrambi.

**Esempio 1 (modello):**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Esempio 2 (dataset):**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` mostra una pagina di un altro sito come scheda di anteprima. Titolo, descrizione e immagine vengono letti dai tag Open Graph della pagina quando il sito viene generato, quindi i lettori non caricano nulla da lì.

<!-- prettier-ignore-start -->
| Parametro | Descrizione |
| --- | --- |
| `url` | **Obbligatorio.** Indirizzo della pagina |
| `title` | Sostituisce il titolo della pagina |
| `description` | Sostituisce la sua descrizione |
| `image` | Sostituisce la sua immagine con un file del page bundle, un file in `assets/` o un URL. Con `"false"` non viene mostrata alcuna immagine |
<!-- prettier-ignore-end -->

Se la pagina non è raggiungibile, la build mostra un avviso e la scheda riporta ciò che hai scritto, altrimenti l'indirizzo.

**Esempio:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
