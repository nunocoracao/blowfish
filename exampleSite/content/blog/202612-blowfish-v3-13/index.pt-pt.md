---
title: "Blowfish 3.13: navegação mais acessível e uma pesquisa mais arrumada"
description: "O Blowfish 3.13 anuncia os novos separadores nas ligações do próprio tema, corrige o foco do teclado no menu móvel, arruma a pesquisa e adiciona uma opção para retirar o título do site dos títulos das páginas."
date: 2026-12-17
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.13 está disponível. Continua o trabalho de acessibilidade da versão 3.12, corrige alguns erros na pesquisa, nos shortcodes e nos redirecionamentos de idioma, adiciona uma nova opção e não tem alterações incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.13.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## As ligações do próprio tema anunciam o novo separador

O Blowfish 3.12 passou a avisar os utilizadores de leitores de ecrã quando uma ligação em Markdown abre num novo separador. As ligações do próprio tema não o faziam: os ícones sociais, os botões de partilha, as entradas externas do menu, os cartões de repositório, os créditos do rodapé e os avatares de contribuidores e patrocinadores abriam um novo separador sem o dizer.

A partir da versão 3.13, todas incluem a mesma nota traduzida "(abre num novo separador)". Nas ligações com texto visível, a nota é invisível e só é lida pelos leitores de ecrã. Nas ligações só com ícone, faz parte da etiqueta, pelo que também aparece na dica, por exemplo "Github (abre num novo separador)". As ligações de email ficam como estavam, porque não abrem um separador.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) por este trabalho.

## Foco do teclado no menu móvel

O menu móvel é uma caixa de diálogo, mas o foco do teclado nunca o acompanhava. Abrir o menu passa agora o foco para o botão de fechar, e fechá-lo devolve o foco ao botão que o abriu, para que quem usa o teclado ou um leitor de ecrã não perca o lugar na página.

## Uma pesquisa mais arrumada

Foram corrigidos dois erros na pesquisa:

- Abrir a pesquisa com `/` ou `Ctrl K`, ou apagar a consulta, já não lista todas as páginas do site. Um campo de pesquisa vazio não mostra resultados.
- Premir `Enter` sem resultados já não recarrega a página.

## Correções nos shortcodes

- **Formatação dentro dos passos:** o texto dentro do shortcode `steps` volta a poder usar negrito, ligações, listas e código em linha.
- **Ligações para a mesma página:** uma ligação como `[ver abaixo](#section)` dentro de `alert`, `lead`, `step`, `stat`, `feature`, `keyword`, `accordionItem` ou `timelineItem` aponta agora para a página atual. Antes apontava para a página inicial.

Obrigado a [drupol](https://github.com/drupol) pela correção do `steps` e a [comnam90](https://github.com/comnam90) por reportar o erro das ligações.

## Títulos de página sem o nome do site

Por omissão, o título de cada página no navegador termina com o título do site, como em "Installation · Blowfish". Uma nova opção remove esse sufixo:

```toml
[seo]
  disableTitleSuffix = true
```

Aplica-se ao `<title>` do HTML e à etiqueta `<meta name="title">` de todas as páginas exceto a página inicial. Combine-a com o parâmetro `seoTitle` do front matter para controlar por completo os títulos das páginas.

## Os redirecionamentos de idioma respeitam as ligações diretas

Com `languageRedirect.enabled`, quem seguia uma ligação para a página inicial de outro idioma, como `/es/`, era enviado de volta para a página inicial do idioma do seu navegador. O redirecionamento pelo idioma do navegador passa a acontecer apenas a partir da página inicial do idioma predefinido, pelo que as ligações diretas e os motores de busca chegam onde foram apontados. Um idioma escolhido manualmente continua a ser lembrado em todo o site.

Obrigado a [acpuchades](https://github.com/acpuchades) por esta correção e pela seguinte.

## Os eventos do Umami carregam pela ordem certa

O rastreador do Umami passa a ser carregado com `defer`, tal como no código do próprio Umami. Os eventos personalizados enviados quando a página acaba de carregar já não se perdem por o rastreador ainda não estar pronto.

## Bibliotecas atualizadas

As bibliotecas incluídas no tema foram atualizadas:

- Mermaid 12.4.1
- Chart.js 4.6.3

O intervalo de versões do Hugo suportado é agora de 0.169.0 a 0.172.3. Os dois avisos de descontinuação que o Hugo 0.169 e posteriores mostravam para o `head.html` do tema desapareceram.

## Como atualizar

Se instalou o Blowfish como módulo do Hugo:

```shell
hugo mod get -u
```

Se o instalou como submódulo do Git:

```shell
git submodule update --remote --merge
```

Vem do Blowfish 2? Siga primeiro o [guia de atualização]({{< ref "blog/202608-upgrade-to-blowfish-v3" >}}).

## Obrigado

Três pessoas fizeram a sua primeira contribuição nesta versão: [acpuchades](https://github.com/acpuchades), [aeciopires](https://github.com/aeciopires), [ChetanThapliyal](https://github.com/ChetanThapliyal). Obrigado, e obrigado a todos os que reportaram problemas e reviram alterações.
