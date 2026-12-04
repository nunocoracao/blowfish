---
title: "Write for the Blowfish blog"
aliases: ["/guides/template/"]
description: "How to contribute a post to the Blowfish blog, with a starter folder you can copy."
date: 2026-12-04
showDate: false
build:
  list: never
---

The Blowfish blog is open to posts from the community: tutorials, case studies, tips, and stories about what you built with the theme. This page is both the guide and the starter. Copy its folder, replace the content, and open a pull request.

## What makes a good post

- It teaches something practical about Blowfish or Hugo.
- It is your own work, and you are happy to publish it here.
- It is written in English. Translations into the other languages of this site are welcome but optional.

## Set up your post

1. Fork and clone the repository:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copy the folder `exampleSite/content/blog/template` and name the copy `YYYYMM-short-title`, in lowercase with hyphens and no spaces.
3. Keep `index.md` and delete the other language files unless you plan to translate them.

## Fill in the front matter

Replace the front matter in `index.md` with your own:

```yaml
---
title: "Your post title"
description: "One sentence about what the reader will learn"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

This page is hidden from the blog list by its `build` setting. Do not copy that block, or your post will not appear.

Already published the post on your own site? Add `externalUrl` with its address and the blog will link straight to it.

## Add images

Replace `featured.jpg` with your cover image. It is used as the thumbnail in the blog list and at the top of the post.

Put any other images in the `img` folder and reference them like this:

```markdown
![Example](img/example.jpg "Image caption")
```

![Example](img/example.jpg "Image caption")

## Preview it

Run the example site and check your post at `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Open a pull request

Open one pull request per post. Thank you for contributing to Blowfish.
