---
title: "Escribe para el blog de Blowfish"
aliases: ["/guides/template/"]
description: "Cómo contribuir con un artículo al blog de Blowfish, con una carpeta de inicio que puedes copiar."
date: 2026-12-04
showDate: false
build:
  list: never
---

El blog de Blowfish está abierto a artículos de la comunidad: tutoriales, casos prácticos, consejos e historias sobre lo que has creado con el tema. Esta página es a la vez la guía y la plantilla. Copia su carpeta, sustituye el contenido y abre un pull request.

## Qué hace bueno a un artículo

- Enseña algo práctico sobre Blowfish o Hugo.
- Es un trabajo propio y quieres publicarlo aquí.
- Está escrito en inglés. Las traducciones a los demás idiomas de este sitio son bienvenidas, pero opcionales.

## Prepara tu artículo

1. Haz un fork del repositorio y clónalo:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copia la carpeta `exampleSite/content/blog/template` y nombra la copia `YYYYMM-titulo-corto`, en minúsculas, con guiones y sin espacios.
3. Conserva `index.md` y elimina los archivos de los demás idiomas, salvo que vayas a traducirlos.

## Completa el front matter

Sustituye el front matter de `index.md` por el tuyo:

```yaml
---
title: "El título de tu artículo"
description: "Una frase sobre lo que aprenderá el lector"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

Esta página está oculta en la lista del blog por su ajuste `build`. No copies ese bloque o tu artículo no aparecerá.

¿Ya publicaste el artículo en tu propio sitio? Añade `externalUrl` con su dirección y el blog enlazará directamente a él.

## Añade imágenes

Sustituye `featured.jpg` por tu imagen de portada. Se usa como miniatura en la lista del blog y en la cabecera del artículo.

Coloca el resto de imágenes en la carpeta `img` y enlázalas así:

```markdown
![Ejemplo](img/example.jpg "Pie de imagen")
```

![Ejemplo](img/example.jpg "Pie de imagen")

## Vista previa

Ejecuta el sitio de ejemplo y revisa tu artículo en `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Abre un pull request

Abre un pull request por artículo. Gracias por contribuir a Blowfish.
