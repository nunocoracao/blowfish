---
title: "Shortcodes: Tarjetas de enlaces y repositorios"
weight: 64
draft: false
description: "Tarjetas de vista previa para páginas web y repositorios."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentación"]
---

## Ansible Galaxy Card

`ansible` muestra una tarjeta para una entrada de [Ansible Galaxy](https://galaxy.ansible.com/), obtenida en el momento de la compilación. Acepta un parámetro `role` o `collection`, ambos en formato `namespace.name`.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] rol de Galaxy en el formato `namespace.name`, p. ej. `geerlingguy.docker` |
| `collection` | [String] colección de Galaxy en el formato `namespace.name`, p. ej. `community.general` |
<!-- prettier-ignore-end -->

Establece exactamente uno de `role` o `collection` por llamada.

Todos los valores de la tarjeta se obtienen en el momento de la compilación mediante `resources.GetRemote` de Hugo. Galaxy no permite solicitudes de origen cruzado, por lo que la tarjeta no se actualiza en el navegador: recompila el sitio para actualizar los valores.

**Ejemplo 1: Rol**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Ejemplo 2: Colección**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` te permite enlazar rápidamente un repositorio de Codeberg a través de la API de Codeberg, proporcionando actualizaciones en tiempo real sobre estadísticas como estrellas y forks.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositorio de Codeberg en formato `usuario/repo` |
<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

`forgejo` te permite enlazar rápidamente un repositorio de Forgejo a través de la API de Forgejo, proporcionando actualizaciones en tiempo real sobre estadísticas como estrellas y forks.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositorio de Forgejo en formato `usuario/repo`|
| `server`  | [String] URL del servidor como `https://codeberg.org`|
<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```

{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea Card

`gitea` te permite enlazar rápidamente un repositorio de Gitea a través de la API de Gitea, proporcionando actualizaciones en tiempo real sobre estadísticas como estrellas y forks.

<!-- prettier-ignore-start -->
| Parámetro | Descripción                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositorio de Gitea en formato `usuario/repo`  |
| `server`  | [String] URL del servidor como `https://git.fsfe.org`       |
<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` te permite enlazar rápidamente un repositorio de GitHub, mostrando y actualizando en tiempo real las estadísticas sobre él, como el número de estrellas y forks.

<!-- prettier-ignore-start -->
| Parámetro       | Descripción                                                   |
|-----------------|---------------------------------------------------------------|
| `repo`          | [String] repositorio de GitHub en formato `usuario/repo`         |
| `showThumbnail` | **Opcional** [boolean] muestra una miniatura para el repositorio. Por defecto: `true` |
<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` te permite enlazar rápidamente un Proyecto de GitLab (la jerga de GitLab para repositorio).
Muestra estadísticas en tiempo real sobre él, como el número de estrellas y forks.
A diferencia de `github`, no puede mostrar el lenguaje de programación principal de un proyecto.
Finalmente, se puede proporcionar una URL de instancia de GitLab personalizada, siempre que el endpoint `api/v4/projects/` esté disponible, haciendo este shortcode compatible con la mayoría de los despliegues auto-alojados / empresariales.

<!-- prettier-ignore-start -->
| Parámetro   | Descripción                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [String] ID numérico del proyecto de GitLab                                       |
| `baseURL`   | [String] URL opcional de la instancia de GitLab, por defecto `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Ejemplo 1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` te permite enlazar rápidamente un modelo o dataset de Hugging Face, mostrando información en tiempo real como el número de likes y descargas, junto con el tipo y descripción.

| Parámetro  | Descripción                                                    |
|------------|----------------------------------------------------------------|
| `model`    | [String] Modelo de Hugging Face en formato `usuario/modelo` |
| `dataset`  | [String] Dataset de Hugging Face en formato `usuario/dataset` |

**Nota:** Usa el parámetro `model` o `dataset`, no ambos.

**Ejemplo 1 (Modelo):**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Ejemplo 2 (Dataset):**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` muestra una página de otro sitio como tarjeta de vista previa. El título, la descripción y la imagen se toman de las etiquetas Open Graph de la página al construir tu sitio, así que tus lectores no cargan nada de ella.

<!-- prettier-ignore-start -->
| Parámetro | Descripción |
| --- | --- |
| `url` | **Obligatorio.** Dirección de la página |
| `title` | Sustituye el título de la página |
| `description` | Sustituye su descripción |
| `image` | Sustituye su imagen por un archivo del page bundle, un archivo de `assets/` o una URL. Usa `"false"` para no mostrar imagen |
<!-- prettier-ignore-end -->

Si no se puede acceder a la página, la construcción muestra un aviso y la tarjeta enseña lo que hayas escrito o, si no, la dirección.

**Ejemplo:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
