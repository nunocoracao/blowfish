---
title: "Blowfish 3.14: pesquisa e blocos de código para todos, botões de transferência e impressão a partir do modo escuro"
description: "O Blowfish 3.14 anuncia os resultados da pesquisa aos leitores de ecrã, permite usar o botão de copiar código com o teclado, acrescenta ícones e versões aos botões, imprime em cores claras a partir do modo escuro e acrescenta opções para CSS inline e Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.14 já está disponível. Continua o trabalho de acessibilidade na pesquisa e nos blocos de código, dá ao shortcode `button` ícones e a versão mais recente, corrige a impressão a partir do modo escuro, acrescenta duas opções facultativas e não tem alterações incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## A pesquisa diz o que encontrou

Os resultados da pesquisa apareciam sem que os leitores de ecrã dissessem nada, e uma pesquisa sem resultados deixava um painel vazio, igual a uma pesquisa que ainda não tinha sido feita.

Agora, quando para de escrever por um instante, os leitores de ecrã anunciam quantos resultados existem, por exemplo "Resultados: 24". Quando nada corresponde, "Nenhum resultado" também aparece no ecrã. As duas mensagens estão traduzidas para as 36 línguas do tema.

## O botão de copiar código funciona com o teclado

O botão de copiar dos blocos de código só existia para quem usa rato: estava escondido de uma forma que também o retirava da ordem de tabulação. Agora alcança-se com `Tab`, aparece quando recebe o foco, mantém o foco depois de copiar em vez de o levar para o topo da página e anuncia "Copiado" aos leitores de ecrã. Para quem usa rato, nada muda.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) pelas duas melhorias.

## Botões de transferência com ícones e versão

O shortcode `button` tem quatro novos parâmetros facultativos: `icon`, `iconPosition`, `version` e `repo`. Com `version="latest"` e um repositório no GitHub, Codeberg ou noutro servidor Forgejo/Gitea, o Blowfish obtém a release mais recente durante a compilação do site e mostra-a como um distintivo:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Transferir
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Transferir
{{< /button >}}

Defina `params.release.version` como alternativa, ou `params.release.lookup = false` para compilações offline. Todas as opções estão na [documentação do shortcode `button`]({{< ref "docs/shortcodes-layout#button" >}}).

Obrigado a [head1328](https://github.com/head1328) por esta funcionalidade.

## Imprimir a partir do modo escuro

Imprimir uma página no modo escuro dava títulos brancos em papel branco. Agora todos os estilos do modo escuro são desativados na impressão, por isso a página é impressa da mesma forma a partir do modo escuro e do modo claro.

## CSS inline facultativo

A nova opção `inlineCSS` escreve a folha de estilos dentro da página em vez de a ligar, eliminando um pedido que bloqueia a renderização:

```toml
inlineCSS = true
```

Está desativada por predefinição: cada página fica maior e o CSS deixa de ficar em cache entre páginas, por isso meça antes de a ativar. A [documentação de configuração]({{< ref "docs/configuration" >}}) indica as limitações.

Obrigado a [alrayyes](https://github.com/alrayyes) por esta opção.

## Umami: alterar os dados antes do envio

O Umami Analytics tem uma nova opção `beforeSend`. Indica uma função JavaScript que o Umami chama antes de enviar qualquer coisa, para que o seu site possa alterar ou descartar o que é registado, por exemplo para manter os tokens das query strings fora das suas estatísticas:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Requer Umami 2.18 ou posterior. A [documentação dos partials]({{< ref "docs/partials#umami-analytics" >}}) tem um exemplo completo.

Obrigado a [acpuchades](https://github.com/acpuchades) por esta opção e pela correção da impressão no modo escuro.

## Correções menores

- A etiqueta em neerlandês para "Atualizado" está agora escrita corretamente: "Bijgewerkt".
- A documentação destas funcionalidades está disponível em todas as línguas da documentação.

## Bibliotecas atualizadas

- Mermaid 13.0.0

O intervalo de versões do Hugo suportado passa a ser de 0.170.0 a 0.173.0.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) e [alrayyes](https://github.com/alrayyes) pelas contribuições para esta versão, e a todos os que reportaram problemas e reviram alterações.
