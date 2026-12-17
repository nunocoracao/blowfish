---
title: "Blowfish 3.13: navegação mais acessível e uma busca mais organizada"
description: "O Blowfish 3.13 anuncia as novas abas nos links do próprio tema, corrige o foco do teclado no menu móvel, organiza a busca e adiciona uma opção para remover o título do site dos títulos das páginas."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.13 está disponível. Ele continua o trabalho de acessibilidade da versão 3.12, corrige alguns bugs na busca, nos shortcodes e nos redirecionamentos de idioma, adiciona uma nova opção e não traz mudanças incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## Os links do próprio tema anunciam a nova aba

O Blowfish 3.12 passou a avisar os usuários de leitores de tela quando um link em Markdown abre em uma nova aba. Os links do próprio tema não faziam isso: os ícones sociais, os botões de compartilhamento, as entradas externas do menu, os cartões de repositório, os créditos do rodapé e os avatares de contribuidores e patrocinadores abriam uma nova aba sem avisar.

A partir da versão 3.13, todos trazem a mesma nota traduzida "(abre em uma nova aba)". Nos links com texto visível, a nota é invisível e só é lida pelos leitores de tela. Nos links apenas com ícone, ela faz parte do rótulo, então também aparece na dica, por exemplo "Github (abre em uma nova aba)". Os links de e-mail ficam como estavam, porque não abrem uma aba.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por este trabalho.

## Foco do teclado no menu móvel

O menu móvel é uma caixa de diálogo, mas o foco do teclado nunca o acompanhava. Abrir o menu agora move o foco para o botão de fechar, e fechá-lo devolve o foco ao botão que o abriu, para que quem usa o teclado ou um leitor de tela não perca o lugar na página.

## Uma busca mais organizada

Dois bugs da busca foram corrigidos:

- Abrir a busca com `/` ou `Ctrl K`, ou apagar a consulta, não lista mais todas as páginas do site. Um campo de busca vazio não mostra resultados.
- Pressionar `Enter` sem resultados não recarrega mais a página.

## Correções nos shortcodes

- **Formatação dentro dos passos:** o texto dentro do shortcode `steps` volta a poder usar negrito, links, listas e código em linha.
- **Links para a mesma página:** um link como `[veja abaixo](#section)` dentro de `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` ou `timelineItem` agora aponta para a página atual. Antes apontava para a página inicial.

Obrigado a [drupol](https://github.com/drupol) pela correção do `steps` e a [comnam90](https://github.com/comnam90) por relatar o bug dos links.

## Títulos de página sem o nome do site

Por padrão, o título de cada página no navegador termina com o título do site, como em "Installation · Blowfish". Uma nova opção remove esse sufixo:

```toml
[seo]
  disableTitleSuffix = true
```

Ela se aplica ao `<title>` do HTML e à tag `<meta name="title">` de todas as páginas, exceto a página inicial. Combine-a com o parâmetro `seoTitle` do front matter para controlar totalmente os títulos das páginas.

## Os redirecionamentos de idioma respeitam os links diretos

Com `languageRedirect.enabled`, quem seguia um link para a página inicial de outro idioma, como `/es/`, era enviado de volta para a página inicial do idioma do seu navegador. O redirecionamento pelo idioma do navegador agora acontece apenas a partir da página inicial do idioma padrão, então os links diretos e os mecanismos de busca chegam aonde foram apontados. Um idioma escolhido manualmente continua sendo lembrado em todo o site.

Obrigado a [acpuchades](https://github.com/acpuchades) por esta correção e pela próxima.

## Os eventos do Umami carregam na ordem certa

O rastreador do Umami agora é carregado com `defer`, como no código do próprio Umami. Os eventos personalizados enviados quando a página termina de carregar não se perdem mais porque o rastreador ainda não estava pronto.

## Bibliotecas atualizadas

As bibliotecas incluídas no tema foram atualizadas:

- Mermaid 12.4.1
- Chart.js 4.6.3

O intervalo de versões do Hugo suportado agora é de 0.169.0 a 0.172.3. Os dois avisos de descontinuação que o Hugo 0.169 e posteriores mostravam para o `head.html` do tema desapareceram.

## Como atualizar

Se você instalou o Blowfish como módulo do Hugo:

```shell
hugo mod get -u
```

Se você o instalou como submódulo do Git:

```shell
git submodule update --remote --merge
```

Vem do Blowfish 2? Siga primeiro o [guia de atualização]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Obrigado

Três pessoas fizeram sua primeira contribuição nesta versão: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Obrigado, e obrigado a todos que relataram problemas e revisaram mudanças.
