---
title: "Inicio rápido"
weight: 15
draft: false
description: "De cero a un sitio en marcha en cinco minutos."
featureimage: "images/v3/quick-start.jpg"
slug: "quick-start"
tags: ["installation", "docs"]
---

Necesitas [Git](https://git-scm.com/) y [Hugo](https://gohugo.io/installation/) 0.169.0 o posterior. ¿Prefieres una guía paso a paso? Ejecuta `npx blowfish-tools new mysite` y responde a sus preguntas.

## Crear el sitio

```shell
hugo new site mysite
cd mysite
git init
git submodule add -b main https://github.com/nunocoracao/blowfish.git themes/blowfish
```

## Configurarlo

Sustituye todo el contenido de `hugo.toml` por esto:

```toml
baseURL = "https://example.com/"
locale = "es"
title = "Mi sitio web"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"] # JSON: el índice de búsqueda

[params]
  colorScheme = "ocean"

[params.author]
  name = "Tu nombre"
  headline = "Una frase sobre ti"

[params.homepage]
  layout = "profile"
  showRecent = true

[[menus.main]]
  name = "Artículos"
  pageRef = "posts"
```

## Escribir un artículo

```shell
hugo new content posts/hello/index.md
```

Añade unas líneas de texto a `content/posts/hello/index.md` e inicia el servidor. La opción `-D` incluye los borradores.

```shell
hugo server -D
```

Abre la dirección que muestra Hugo. Para ponerle una imagen al artículo, guárdala junto a su `index.md` con un nombre que empiece por `feature`, como `feature.jpg`.

## Siguientes pasos

Todos los ajustes funcionan desde este único archivo, porque el tema aporta los valores predeterminados. Los sitios grandes suelen [dividir la configuración en varios archivos]({{< ref "docs/installation#configurar-archivos-de-configuración-del-tema" >}}).

- Elige un [diseño de página de inicio]({{< ref "docs/homepage-layout" >}}).
- Busca un ajuste en [Configuración]({{< ref "docs/configuration" >}}).
- Añade contenido con [shortcodes]({{< ref "docs/shortcodes" >}}).
- Publica el sitio con [Alojamiento y despliegue]({{< ref "docs/hosting-deployment" >}}).
