---
title: "Shortcodes: Cartes de liens et de dépôts"
weight: 64
draft: false
description: "Cartes d'aperçu pour les pages web et les dépôts."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentation"]
---

## Ansible Galaxy Card

`ansible` affiche une carte pour une entrée [Ansible Galaxy](https://galaxy.ansible.com/), récupérée au moment de la compilation. Il accepte un paramètre `role` ou `collection`, tous deux au format `namespace.name`.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] rôle Galaxy au format `namespace.name`, par ex. `geerlingguy.docker` |
| `collection` | [String] collection Galaxy au format `namespace.name`, par ex. `community.general` |
<!-- prettier-ignore-end -->

Définissez exactement un seul des paramètres `role` ou `collection` par appel.

Toutes les valeurs de la carte sont récupérées au moment de la compilation via `resources.GetRemote` de Hugo. Galaxy n'autorise pas les requêtes cross-origin, la carte n'est donc pas actualisée dans le navigateur — recompilez le site pour mettre à jour les valeurs.

**Exemple 1 : Rôle**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Exemple 2 : Collection**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` vous permet de créer rapidement un lien vers un dépôt Codeberg via l'API Codeberg, fournissant des mises à jour en temps réel sur les statistiques telles que les étoiles et les forks.

<!-- prettier-ignore-start -->
| Paramètre | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] dépôt Codeberg au format `utilisateur/repo` |
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

`forgejo` vous permet de créer rapidement un lien vers un dépôt Forgejo via l'API Forgejo, fournissant des mises à jour en temps réel sur les statistiques telles que les étoiles et les forks.

<!-- prettier-ignore-start -->
| Paramètre | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] dépôt Forgejo au format `utilisateur/repo`|
| `server`  | [String] URL du serveur comme `https://codeberg.org`|
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```

{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea Card

`gitea` vous permet de créer rapidement un lien vers un dépôt Gitea via l'API Gitea, fournissant des mises à jour en temps réel sur les statistiques telles que les étoiles et les forks.

<!-- prettier-ignore-start -->
| Paramètre | Description                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] dépôt Gitea au format `utilisateur/repo`  |
| `server`  | [String] URL du serveur comme `https://git.fsfe.org`       |
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` vous permet de créer rapidement un lien vers un dépôt GitHub, tout en affichant et mettant à jour en temps réel les statistiques le concernant, comme le nombre d'étoiles et de forks.

<!-- prettier-ignore-start -->
| Paramètre       | Description                                                   |
|-----------------|---------------------------------------------------------------|
| `repo`          | [String] dépôt GitHub au format `utilisateur/repo`         |
| `showThumbnail` | **Optionnel** [boolean] affiche une vignette pour le dépôt. Par défaut : `true` |
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` vous permet de créer rapidement un lien vers un projet GitLab (le terme GitLab pour dépôt).
Il affiche les statistiques en temps réel le concernant, comme le nombre d'étoiles et de forks.
Contrairement à `github`, il ne peut pas afficher le langage de programmation principal d'un projet.
Enfin, une URL d'instance GitLab personnalisée peut être fournie, tant que le point de terminaison `api/v4/projects/` est disponible, ce qui rend ce shortcode compatible avec la plupart des déploiements auto-hébergés / entreprise.

<!-- prettier-ignore-start -->
| Paramètre   | Description                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [String] ID numérique du projet GitLab                                       |
| `baseURL`   | [String] URL optionnelle de l'instance GitLab, par défaut `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Exemple 1 :**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` vous permet de créer rapidement un lien vers un modèle ou un dataset Hugging Face, affichant des informations en temps réel comme le nombre de likes et de téléchargements, ainsi que le type et la description.

| Paramètre  | Description                                                    |
|------------|----------------------------------------------------------------|
| `model`    | [String] Modèle Hugging Face au format `utilisateur/modèle` |
| `dataset`  | [String] Dataset Hugging Face au format `utilisateur/dataset` |

**Note :** Utilisez soit le paramètre `model` soit `dataset`, pas les deux.

**Exemple 1 (Modèle) :**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Exemple 2 (Dataset) :**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` affiche une page d'un autre site sous forme de carte d'aperçu. Le titre, la description et l'image viennent des balises Open Graph de la page lors de la construction de votre site : vos lecteurs ne chargent donc rien depuis celle-ci.

<!-- prettier-ignore-start -->
| Paramètre | Description |
| --- | --- |
| `url` | **Obligatoire.** Adresse de la page |
| `title` | Remplace le titre de la page |
| `description` | Remplace sa description |
| `image` | Remplace son image par un fichier du page bundle, un fichier de `assets/` ou une URL. `"false"` n'affiche pas d'image |
<!-- prettier-ignore-end -->

Si la page est inaccessible, la construction affiche un avertissement et la carte montre ce que vous avez écrit, sinon l'adresse.

**Exemple:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
