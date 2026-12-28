---
title: "Build a site that feels unmistakably yours."
description: "A modern, flexible Hugo theme for blogs, documentation, portfolios, and more."
lastmod: 2026-12-28
heroLead: "Blowfish gives you fast pages, expressive layouts, thoughtful defaults, and practical content building blocks, so you can focus on the thing you want to say."
heroButtons:
  - label: "Get started"
    url: "/docs/installation/"
  - label: "Explore the docs"
    url: "/docs/"
    style: "outline"
  - label: "Star on GitHub"
    url: "https://github.com/nunocoracao/blowfish"
    style: "outline"
    github: "nunocoracao/blowfish"
heroImage: "images/v3/welcome.png"
---

{{< stats columns="4" >}}
{{< stat value="98" label="Lighthouse performance" >}}Median mobile score of this page in our local tests, up from 75 thanks to automatic WebP images. <a class="underline" href="/blog/202612-blowfish-v3-16/">See the numbers</a>{{< /stat >}}
{{< stat value="7" label="Homepage layouts" >}}Choose the structure that suits the site you are making.{{< /stat >}}
{{< stat value="40+" label="Shortcodes" >}}Compose expressive content without maintaining one-off templates.{{< /stat >}}
{{< stat value="100%" label="Your content" >}}Portable Markdown, familiar Hugo configuration, and no lock-in.{{< /stat >}}
{{< /stats >}}

{{< feature-grid columns="4" >}}
{{< feature icon="list-check" title="Make it yours" url="/docs/configuration/" >}}
A coherent system of layouts, colours, typography, and content controls.
{{< /feature >}}
{{< feature icon="code" title="Compose faster" url="/docs/shortcodes/" label="Browse shortcodes" >}}
Useful components for richer stories, clearer documentation, and less custom glue.
{{< /feature >}}
{{< feature icon="heart" title="Made in the open" url="/users/" >}}
Explore real sites, community contributions, and patterns that hold up in production.
{{< /feature >}}
{{< feature icon="wand-magic-sparkles" title="Built for AI agents" url="/docs/installation/#agent-skill" label="Install the skill" >}}
Blowfish ships an agent skill that teaches Claude Code and other coding agents how to install, configure, and build with the theme.
{{< /feature >}}
{{< /feature-grid >}}

{{< alert >}}
**New here?** The [quick start]({{< ref "docs/quick-start" >}}) takes five minutes. Start a new site with `npx blowfish-tools new <site>` or [upgrade an existing site]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}). What is new is in the [release notes](https://github.com/nunocoracao/blowfish/releases/latest).

**Working with a coding agent?** In Claude Code, run `/plugin marketplace add nunocoracao/blowfish`, then `/plugin install blowfish@blowfish`. For another agent that reads project skills, copy the [`blowfish` skill folder](https://github.com/nunocoracao/blowfish/tree/main/.claude/skills/blowfish) into your site at `.claude/skills/blowfish/`.
{{< /alert >}}
