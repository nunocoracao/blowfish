---
title: "Crea un sito che sia inconfondibilmente tuo."
description: "Un tema Hugo moderno e flessibile per blog, documentazione, portfolio e altro."
lastmod: 2026-12-28
heroLead: "Blowfish ti offre pagine veloci, layout espressivi, impostazioni predefinite ben pensate e blocchi di contenuto pratici, così puoi concentrarti su ciò che vuoi raccontare."
heroButtons:
  - label: "Inizia"
    url: "/it/docs/installation/"
  - label: "Esplora la documentazione"
    url: "/it/docs/"
    style: "outline"
  - label: "Metti una stella su GitHub"
    url: "https://github.com/nunocoracao/blowfish"
    style: "outline"
    github: "nunocoracao/blowfish"
heroImage: "images/v3/welcome.png"
---

{{< stats columns="4" >}}
{{< stat value="98" label="Prestazioni Lighthouse" >}}Punteggio mobile mediano di questa pagina nei nostri test locali, prima 75, grazie alle immagini WebP automatiche. <a class="underline" href="/it/blog/202612-blowfish-v3-16/">Guarda i numeri</a>{{< /stat >}}
{{< stat value="7" label="Layout della homepage" >}}Scegli la struttura più adatta al sito che stai creando.{{< /stat >}}
{{< stat value="40+" label="Shortcode" >}}Componi contenuti espressivi senza mantenere template su misura.{{< /stat >}}
{{< stat value="100%" label="I tuoi contenuti" >}}Markdown portabile, configurazione Hugo familiare e nessun lock-in.{{< /stat >}}
{{< /stats >}}

{{< feature-grid columns="4" >}}
{{< feature icon="list-check" title="Rendilo tuo" url="/it/docs/configurazioni/" >}}
Un sistema coerente di layout, colori, tipografia e controlli dei contenuti.
{{< /feature >}}
{{< feature icon="code" title="Componi più velocemente" url="/it/docs/shortcodes/" label="Sfoglia gli shortcode" >}}
Componenti utili per storie più ricche, documentazione più chiara e meno codice su misura.
{{< /feature >}}
{{< feature icon="heart" title="Sviluppato in aperto" url="/it/users/" >}}
Esplora siti reali, contributi della community e pattern che reggono in produzione.
{{< /feature >}}
{{< feature icon="wand-magic-sparkles" title="Pensato per gli agenti IA" url="/it/docs/installation/#skill-per-agenti" label="Installa la skill" >}}
Blowfish include una skill che insegna a Claude Code e ad altri agenti di programmazione a installare, configurare e usare il tema.
{{< /feature >}}
{{< /feature-grid >}}

{{< alert >}}
**Prima volta qui?** L'[avvio rapido]({{< ref "docs/quick-start" >}}) richiede cinque minuti. Crea un nuovo sito con `npx blowfish-tools new <site>` oppure [aggiorna un sito esistente]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}). Le novità sono nelle [note di rilascio](https://github.com/nunocoracao/blowfish/releases/latest).

**Lavori con un agente di programmazione?** In Claude Code esegui `/plugin marketplace add nunocoracao/blowfish`, poi `/plugin install blowfish@blowfish`. Per un altro agente che legge le skill del progetto, copia la [cartella della skill `blowfish`](https://github.com/nunocoracao/blowfish/tree/main/.claude/skills/blowfish) in `.claude/skills/blowfish/` del tuo sito.
{{< /alert >}}
