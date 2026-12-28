---
title: "Blowfish 3.14: busca e blocos de código para todos, botões de download e impressão no modo escuro"
description: "O Blowfish 3.14 anuncia os resultados da busca para leitores de tela, permite usar o botão de copiar código pelo teclado, adiciona ícones e versões aos botões, imprime em cores claras a partir do modo escuro e adiciona opções para CSS inline e Umami."
date: 2026-12-23
tags: ["blowfish", "hugo", "release", "accessibility"]
showauthor: false
authors: ["nunocoracao"]
---

{{< lead >}}
O Blowfish 3.14 chegou. Ele continua o trabalho de acessibilidade na busca e nos blocos de código, dá ao shortcode `button` ícones e a versão mais recente, corrige a impressão a partir do modo escuro, adiciona duas opções opcionais e não tem mudanças incompatíveis.
{{< /lead >}}

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

{{< button href="https://github.com/nunocoracao/blowfish/releases/tag/v3.14.0" target="_blank" >}}
Notas da versão no GitHub
{{< /button >}}

## A busca diz o que encontrou

Os resultados da busca apareciam sem que os leitores de tela dissessem nada, e uma busca sem resultados deixava um painel vazio, igual a uma busca que ainda não tinha sido feita.

Agora, quando você para de digitar por um instante, os leitores de tela anunciam quantos resultados existem, por exemplo "Resultados: 24". Quando nada corresponde, "Nenhum resultado" também aparece na tela. As duas mensagens estão traduzidas para os 36 idiomas do tema.

## O botão de copiar código funciona pelo teclado

O botão de copiar dos blocos de código só existia para quem usa mouse: ele ficava escondido de um jeito que também o tirava da ordem de tabulação. Agora ele é alcançado com `Tab`, aparece quando recebe o foco, mantém o foco depois de copiar em vez de levar você para o topo da página e anuncia "Copiado" para leitores de tela. Para quem usa mouse, nada muda.

Obrigado a [Timdebruijn](https://github.com/Timdebruijn) pelas duas melhorias.

## Botões de download com ícones e versão

O shortcode `button` ganhou quatro parâmetros opcionais: `icon`, `iconPosition`, `version` e `repo`. Com `version="latest"` e um repositório no GitHub, Codeberg ou outro servidor Forgejo/Gitea, o Blowfish busca a release mais recente durante o build do site e a mostra como um selo:

```md
{{</* button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" */>}}
Baixar
{{</* /button */>}}
```

{{< button href="https://github.com/nunocoracao/blowfish/releases/latest" icon="download" version="latest" repo="https://github.com/nunocoracao/blowfish" >}}
Baixar
{{< /button >}}

Defina `params.release.version` como alternativa, ou `params.release.lookup = false` para builds offline. Veja todas as opções na [documentação do shortcode `button`]({{< ref "docs/shortcodes-layout#button" >}}).

Obrigado a [head1328](https://github.com/head1328) por este recurso.

## Imprimir a partir do modo escuro

Imprimir uma página no modo escuro resultava em títulos brancos em papel branco. Agora todos os estilos do modo escuro são desativados na impressão, então a página sai igual a partir do modo escuro e do modo claro.

## CSS inline opcional

A nova opção `inlineCSS` grava a folha de estilos dentro da página em vez de vinculá-la, eliminando uma requisição que bloqueia a renderização:

```toml
inlineCSS = true
```

Ela vem desativada: cada página fica maior e o CSS deixa de ser armazenado em cache entre páginas, então meça antes de ativar. A [documentação de configuração]({{< ref "docs/configuration" >}}) lista as ressalvas.

Obrigado a [alrayyes](https://github.com/alrayyes) por esta opção.

## Umami: alterar os dados antes do envio

O Umami Analytics ganhou a opção `beforeSend`. Ela indica uma função JavaScript que o Umami chama antes de enviar qualquer coisa, para que o seu site possa alterar ou descartar o que é registrado, por exemplo para manter tokens de query strings fora das suas estatísticas:

```toml
[umamiAnalytics]
  beforeSend = "umamiBeforeSend"
```

Requer Umami 2.18 ou posterior. A [documentação de partials]({{< ref "docs/partials#umami-analytics" >}}) tem um exemplo completo.

Obrigado a [acpuchades](https://github.com/acpuchades) por esta opção e pela correção da impressão no modo escuro.

## Correções menores

- O rótulo em holandês de "Atualizado" agora está escrito corretamente: "Bijgewerkt".
- A documentação desses recursos está disponível em todos os idiomas da documentação.

## Bibliotecas atualizadas

- Mermaid 13.0.0

A faixa de versões do Hugo suportada agora vai de 0.170.0 a 0.173.0.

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

Obrigado a [Timdebruijn](https://github.com/Timdebruijn), [head1328](https://github.com/head1328), [acpuchades](https://github.com/acpuchades) e [alrayyes](https://github.com/alrayyes) pelas contribuições para esta versão, e a todos que relataram problemas e revisaram mudanças.
