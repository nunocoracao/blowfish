---
title: "Shortcodes: Texto e avisos"
weight: 62
draft: false
description: "Alertas, emblemas, ícones, notas laterais e outros estilos de texto."
featureimage: "images/v3/shortcodes-text.jpg"
slug: "shortcodes-text"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Admonition

As admonitions permitem-lhe inserir caixas de chamada atraentes no seu conteúdo.

As admonitions servem um propósito semelhante ao shortcode alert, mas são implementadas através de hooks de renderização do Hugo. A diferença principal é a sintaxe: as admonitions utilizam sintaxe Markdown, tornando-as mais portáveis entre diferentes plataformas, enquanto os shortcodes são específicos do Hugo. A sintaxe assemelha-se aos alertas do GitHub:

```md
> [!TIP]
> Uma admonition do tipo Tip.

> [!TIP]+ Título personalizado + ícone personalizado
> Uma admonition recolhível com título personalizado.
{icon="twitter"}
```

> [!TIP]
> Uma admonition do tipo Tip.

> [!TIP]+ Título personalizado + ícone personalizado
> Uma admonition recolhível com título personalizado.
{icon="twitter"}

O sinal de alerta (`+` ou `-`) é opcional para controlar se a admonition está recolhida ou não. Note que o sinal de alerta só é compatível com o Obsidian.

> [!INFO]- Tipos suportados
> Os tipos válidos de admonition incluem [tipos de alerta do GitHub](https://github.blog/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/) e [tipos de callout do Obsidian](https://help.obsidian.md/callouts). Os tipos não diferenciam maiúsculas de minúsculas.
>
> **Tipos do GitHub:** `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`
> **Tipos do Obsidian:** `note`, `abstract`, `info`, `todo`, `tip`, `success`, `question`, `warning`, `failure`, `danger`, `bug`, `example`, `quote`

> [!INFO]- Personalizar admonitions
> Consulte o [guia de personalização de admonitions](https://github.com/nunocoracao/blowfish/blob/main/layouts/_default/_markup/render-blockquote.html).

## Alert

`alert` apresenta o seu conteúdo como uma caixa de mensagem estilizada dentro do seu artigo. É útil para chamar a atenção para informações importantes que não quer que o leitor perca.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `icon` | **Opcional.** O ícone a apresentar no lado esquerdo.<br>**Predefinição:** `triangle-exclamation` (Consulte o [shortcode icon](#icon) para mais detalhes sobre a utilização de ícones.) |
| `iconColor` | **Opcional.** A cor do ícone em estilo CSS básico.<br>Pode ser valores hexadecimais (`#FFFFFF`) ou nomes de cores (`white`)<br>Por predefinição escolhido com base no tema de cores atual. |
| `cardColor` | **Opcional.** A cor do fundo do cartão em estilo CSS básico.<br>Pode ser valores hexadecimais (`#FFFFFF`) ou nomes de cores (`white`)<br>Por predefinição escolhido com base no tema de cores atual. |
| `textColor` | **Opcional.** A cor do texto em estilo CSS básico.<br>Pode ser valores hexadecimais (`#FFFFFF`) ou nomes de cores (`white`)<br>Por predefinição escolhido com base no tema de cores atual. |
<!-- prettier-ignore-end -->

A entrada é escrita em Markdown, pelo que pode formatá-la como desejar.

**Exemplo 1:** Sem parâmetros

```md
{{</* alert */>}}
**Aviso!** Esta ação é destrutiva!
{{</* /alert */>}}
```

{{< alert >}}
**Aviso!** Esta ação é destrutiva!
{{< /alert >}}

**Exemplo 2:** Parâmetro não nomeado

```md
{{</* alert "twitter" */>}}
Não te esqueças de me [seguir](https://twitter.com/nunocoracao) no Twitter.
{{</* /alert */>}}
```

{{< alert "twitter" >}}
Não te esqueças de me [seguir](https://twitter.com/nunocoracao) no Twitter.
{{< /alert >}}

**Exemplo 3:** Parâmetros nomeados

```md
{{</* alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" */>}}
Isto é um erro!
{{</* /alert */>}}
```

{{< alert icon="fire" cardColor="#e63946" iconColor="#1d3557" textColor="#f1faee" >}}
Isto é um erro!
{{< /alert >}}

## Badge

`badge` apresenta um componente de badge estilizado que é útil para apresentar metadados.

**Exemplo:**

```md
{{</* badge */>}}
Novo artigo!
{{</* /badge */>}}
```

{{< badge >}}
Novo artigo!
{{< /badge >}}

## Email

Cria uma ligação mailto ofuscada:

```md
{{</* email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" */>}}
```

{{< email email="mailto:hello@test.com" text="text" subject="Reply to awesome article" >}}

## Icon

`icon` apresenta um ícone SVG e recebe o nome do ícone como único parâmetro. O ícone é escalado para corresponder ao tamanho do texto atual.

**Exemplo:**

```md
{{</* icon "github" */>}}
```

**Saída:** {{< icon "github" >}}

Os ícones são preenchidos utilizando pipelines do Hugo, o que os torna muito flexíveis. O Blowfish inclui vários ícones integrados para redes sociais, ligações e outros propósitos. Consulte a página de [exemplos de ícones]({{< ref "samples/icons" >}}) para uma lista completa dos ícones suportados.

Ícones personalizados podem ser adicionados fornecendo os seus próprios assets de ícones no diretório `assets/icons/` do seu projeto. O ícone pode então ser referenciado no shortcode utilizando o nome do ficheiro SVG sem a extensão `.svg`.

Ícones também podem ser utilizados em partials chamando o [partial icon]({{< ref "partials#icon" >}}).

## Keyword

O componente `keyword` pode ser utilizado para destacar visualmente certas palavras ou frases importantes, por exemplo, competências profissionais, etc. O shortcode `keywordList` pode ser utilizado para agrupar múltiplos itens `keyword`. Cada item pode ter as seguintes propriedades.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                             |
| --------- | --------------------------------------- |
| `icon`    | Ícone opcional a utilizar no keyword |
<!-- prettier-ignore-end -->

A entrada é escrita em Markdown, pelo que pode formatá-la como desejar.

**Exemplo 1:**

```md
{{</* keyword */>}} *Super* competência {{</* /keyword */>}}
```

{{< keyword >}} _Super_ competência {{< /keyword >}}

**Exemplo 2:**

```md
{{</* keywordList */>}}
{{</* keyword icon="github" */>}} Lorem ipsum dolor. {{</* /keyword */>}}
{{</* keyword icon="code" */>}} Competência **importante** {{</* /keyword */>}}
{{</* /keywordList */>}}

{{</* keyword */>}} Competência *independente* {{</* /keyword */>}}
```

{{< keywordList >}}
{{< keyword icon="github" >}} Lorem ipsum dolor {{< /keyword >}}
{{< keyword icon="code" >}} Competência **importante** {{< /keyword >}}
{{< /keywordList >}}
{{< keyword >}} Competência _independente_ {{< /keyword >}}

## Lead

`lead` é utilizado para dar ênfase ao início de um artigo. Pode ser utilizado para estilizar uma introdução ou para chamar a atenção para uma informação importante. Basta envolver qualquer conteúdo Markdown no shortcode `lead`.

**Exemplo:**

```md
{{</* lead */>}}
Quando a vida te der limões, faz limonada.
{{</* /lead */>}}
```

{{< lead >}}
Quando a vida te der limões, faz limonada.
{{< /lead >}}

## LTR/RTL

`ltr` e `rtl` permitem-lhe misturar os seus conteúdos. Muitos utilizadores de idiomas RTL querem incluir partes do conteúdo em LTR. Utilizando este shortcode poderá fazê-lo, e ao aproveitar `%` como o delimitador mais externo no shortcode [Hugo shortcodes](https://gohugo.io/content-management/shortcodes/#shortcodes-with-markdown), qualquer markdown dentro será renderizado normalmente.

**Exemplo:**

```md
- Esta é uma lista markdown.
- Por predefinição direção LTR
{{%/* rtl */%}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{%/* /rtl */%}}
```

- Esta é uma lista markdown.
- Por predefinição direção LTR
{{% rtl %}}
- هذه القائمة باللغة العربية
- من اليمين الى اليسار
{{% /rtl %}}

## Sidenote

`sidenote` coloca uma nota atrás de um pequeno botão no texto. Abre e fecha sem JavaScript, funciona com o teclado e é impressa entre parênteses.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `label` | Texto do botão, `+` por omissão |
<!-- prettier-ignore-end -->

**Exemplo:**

```md
A receita é mais antiga do que parece{{</* sidenote */>}}Apareceu pela primeira vez num livro de receitas de *1747*.{{</* /sidenote */>}} e ainda funciona.
```

A receita é mais antiga do que parece{{< sidenote >}}Apareceu pela primeira vez num livro de receitas de *1747*.{{< /sidenote >}} e ainda funciona.

## Swatches

`swatches` apresenta um conjunto de até três cores diferentes para mostrar elementos de cor como uma paleta de cores. Este shortcode recebe os códigos `HEX` de cada cor e cria os elementos visuais para cada uma.

**Exemplo**

```md
{{</* swatches "#64748b" "#3b82f6" "#06b6d4" */>}}
```

**Saída**
{{< swatches "#64748b" "#3b82f6" "#06b6d4" >}}

## TypeIt

[TypeIt](https://www.typeitjs.com) é a ferramenta JavaScript mais versátil para criar efeitos de máquina de escrever no planeta. Com uma configuração simples, permite-lhe digitar strings simples ou múltiplas que fazem quebras de linha, apagam e substituem umas às outras, e pode até lidar com strings que contêm HTML complexo.

O Blowfish implementa um subconjunto das funcionalidades do TypeIt utilizando um `shortcode`. Escreva o seu texto dentro do shortcode `typeit` e utilize os seguintes parâmetros para configurar o comportamento desejado.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `tag` | [String] Tag `html` que será utilizada para renderizar as strings. |
| `classList` | [String] Lista de classes `css` para aplicar ao elemento `html`. |
| `initialString` | [String] String inicial que aparecerá escrita e será substituída. |
| `speed` | [number] Velocidade de digitação, medida em milissegundos entre cada passo. |
| `lifeLike` | [boolean] Torna o ritmo de digitação irregular, como se uma pessoa real estivesse a fazer. |
| `startDelay` | [number] A quantidade de tempo antes do plugin começar a digitar após ser inicializado. |
| `breakLines` | [boolean] Se múltiplas strings são impressas uma sobre a outra (true), ou se são apagadas e substituídas umas pelas outras (false). |
| `waitUntilVisible` | [boolean] Determina se a instância começará quando carregada ou apenas quando o elemento alvo se tornar visível no viewport. A predefinição é `true` |
| `loop` | [boolean] Se as suas strings serão continuamente repetidas após a conclusão |

<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* typeit */>}}
Lorem ipsum dolor sit amet
{{</* /typeit */>}}
```

{{< typeit >}}
Lorem ipsum dolor sit amet
{{< /typeit >}}

**Exemplo 2:**

```md
{{</* typeit
  tag=h1
  lifeLike=true
*/>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{</* /typeit */>}}
```

{{< typeit
  tag=h1
  lifeLike=true
>}}
Lorem ipsum dolor sit amet,
consectetur adipiscing elit.
{{< /typeit >}}

**Exemplo 3:**

```md
{{</* typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
*/>}}
"Francamente, minha querida, não quero saber." E Tudo o Vento Levou (1939)
"Vou fazer-lhe uma oferta que ele não pode recusar." O Padrinho (1972)
"Toto, tenho a sensação de que já não estamos no Kansas." O Feiticeiro de Oz (1939)
{{</* /typeit */>}}
```

{{< typeit
  tag=h3
  speed=50
  breakLines=false
  loop=true
>}}
"Frankly, my dear, I don't give a damn." Gone with the Wind (1939)
"I'm gonna make him an offer he can't refuse." The Godfather (1972)
"Toto, I've a feeling we're not in Kansas anymore." The Wizard of Oz (1939)
{{< /typeit >}}
