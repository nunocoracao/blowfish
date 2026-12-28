---
title: "Contenuti multimediali"
date: 2019-03-10
description: "Una breve descrizione degli shortcode di Hugo"
summary: "Questo è un _esempio_ di riepilogo con contenuto **ricco**."
tags: ["shortcodes", "privacy", "sample", "gist", "twitter", "youtube", "vimeo"]
type: 'sample'
---

Hugo include diversi [shortcode integrati](https://gohugo.io/content-management/shortcodes/#embedded) per i contenuti multimediali, insieme a una [configurazione per la privacy](https://gohugo.io/about/hugo-and-gdpr/) e a una serie di _shortcode semplici_ che permettono di incorporare versioni statiche e senza JS di vari contenuti dei social media.

## YouTube

Ecco un esempio con lo shortcode integrato `youtube`.

{{< youtube ZJthWmvUzzc >}}

## Twitter

Questo esempio usa lo shortcode `x` per mostrare un tweet. Richiede due parametri con nome, `user` e `id`.

{{< x user="DesignReviewed" id="1085870671291310081" >}}

In alternativa, puoi usare lo shortcode `tweet` per incorporare una scheda di Twitter completa.

## Gist

Lo shortcode `gist` permette di incorporare un Gist di GitHub. Richiede due parametri senza nome: il nome utente e l'ID del Gist.

{{< gist nunocoracao 2779792841f7ffa7c7e62dc4d38626d4 >}}

## Vimeo

Lo shortcode `vimeo_simple` incorpora un video di Vimeo.

{{< vimeo_simple 48912912 >}}
