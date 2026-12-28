---
title: "Shortcodes: Link- und Repository-Karten"
weight: 64
draft: false
description: "Vorschaukarten für Webseiten und Repositories."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "dokumentation"]
---

## Ansible Galaxy Card

`ansible` rendert eine Karte für einen [Ansible Galaxy](https://galaxy.ansible.com/)-Eintrag, der zur Build-Zeit abgerufen wird. Es akzeptiert entweder einen `role`- oder einen `collection`-Parameter, beide im Format `namespace.name`.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] Galaxy-Rolle im Format `namespace.name`, z.B. `geerlingguy.docker` |
| `collection` | [String] Galaxy-Collection im Format `namespace.name`, z.B. `community.general` |
<!-- prettier-ignore-end -->

Setzen Sie pro Aufruf genau einen der Parameter `role` oder `collection`.

Alle Kartenwerte werden zur Build-Zeit über Hugos `resources.GetRemote` abgerufen. Galaxy erlaubt keine Cross-Origin-Anfragen, daher wird die Karte im Browser nicht aktualisiert — bauen Sie die Website neu, um die Werte zu aktualisieren.

**Beispiel 1: Rolle**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Beispiel 2: Collection**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` ermöglicht es Ihnen, schnell ein Codeberg-Repository über die Codeberg-API zu verlinken und dabei Echtzeit-Updates zu Statistiken wie Stars und Forks bereitzustellen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] Codeberg-Repo im Format `benutzername/repo` |
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

`forgejo` ermöglicht es Ihnen, schnell ein Forgejo-Repository über die Forgejo-API zu verlinken und dabei Echtzeit-Updates zu Statistiken wie Stars und Forks bereitzustellen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] Forgejo-Repo im Format `benutzername/repo`|
| `server`  | [String] Server-URL wie `https://codeberg.org`|
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```

{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea Card

`gitea` ermöglicht es Ihnen, schnell ein Gitea-Repository über die Gitea-API zu verlinken und dabei Echtzeit-Updates zu Statistiken wie Stars und Forks bereitzustellen.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] Gitea-Repo im Format `benutzername/repo`  |
| `server`  | [String] Server-URL wie `https://git.fsfe.org`       |
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` ermöglicht es Ihnen, schnell ein GitHub-Repository zu verlinken und dabei Statistiken wie die Anzahl der Stars und Forks in Echtzeit anzuzeigen und zu aktualisieren.

<!-- prettier-ignore-start -->
| Parameter       | Beschreibung                                                   |
|-----------------|---------------------------------------------------------------|
| `repo`          | [String] GitHub-Repo im Format `benutzername/repo`         |
| `showThumbnail` | **Optional** [boolean] Zeigt ein Thumbnail für das Repository an. Standard: `true` |
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` ermöglicht es Ihnen, schnell ein GitLab-Projekt (GitLabs Bezeichnung für Repository) zu verlinken.
Es zeigt Echtzeit-Statistiken wie die Anzahl der Stars und Forks an.
Im Gegensatz zu `github` kann es nicht die Hauptprogrammiersprache eines Projekts anzeigen.
Schließlich kann eine benutzerdefinierte GitLab-Instanz-URL angegeben werden, solange der Endpunkt `api/v4/projects/` verfügbar ist, was diesen Shortcode mit den meisten selbstgehosteten/Enterprise-Deployments kompatibel macht.

<!-- prettier-ignore-start -->
| Parameter   | Beschreibung                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [String] GitLab numerische Projekt-ID                                       |
| `baseURL`   | [String] optionale GitLab-Instanz-URL, Standard ist `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Beispiel 1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` ermöglicht es Ihnen, schnell ein Hugging Face-Modell oder -Dataset zu verlinken und dabei Echtzeit-Informationen wie die Anzahl der Likes und Downloads sowie Typ und Beschreibung anzuzeigen.

| Parameter  | Beschreibung                                                    |
|------------|----------------------------------------------------------------|
| `model`    | [String] Hugging Face-Modell im Format `benutzername/modell` |
| `dataset`  | [String] Hugging Face-Dataset im Format `benutzername/dataset` |

**Hinweis:** Verwenden Sie entweder den Parameter `model` oder `dataset`, nicht beide.

**Beispiel 1 (Modell):**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Beispiel 2 (Dataset):**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` zeigt eine Seite einer anderen Website als Vorschaukarte. Titel, Beschreibung und Bild kommen beim Bauen Ihrer Website aus den Open-Graph-Tags der Seite. Ihre Leser laden also nichts von dort.

<!-- prettier-ignore-start -->
| Parameter | Beschreibung |
| --- | --- |
| `url` | **Erforderlich.** Adresse der Seite |
| `title` | Ersetzt den Titel der Seite |
| `description` | Ersetzt ihre Beschreibung |
| `image` | Ersetzt ihr Bild durch eine Datei aus dem Page Bundle, eine Datei in `assets/` oder eine URL. `"false"` zeigt kein Bild |
<!-- prettier-ignore-end -->

Ist die Seite nicht erreichbar, gibt der Build eine Warnung aus und die Karte zeigt Ihre eigenen Angaben, sonst die Adresse.

**Beispiel:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
