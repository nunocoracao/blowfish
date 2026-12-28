---
title: "Configuração"
weight: 40
draft: false
description: "Todas as variáveis de configuração disponíveis no Blowfish."
featureimage: "images/v3/configuration-system.png"
slug: "configuration"
tags: ["configuração", "documentação"]
series: ["Documentação"]
series_order: 4
---

O Blowfish é um tema altamente personalizável e utiliza algumas das funcionalidades mais recentes do Hugo para simplificar a sua configuração.

O tema vem com uma configuração predefinida que lhe permite começar com um blogue básico ou site estático.

{{< alert "wand-magic-sparkles" >}}
Trabalha com um agente de programação com IA? O Blowfish inclui uma **skill para agentes** que ensina agentes como o Claude Code a instalar, configurar e trabalhar com o tema, consulte a [página de instalação]({{< ref "docs/installation" >}}) para a configurar.
{{< /alert >}}

> Os ficheiros de configuração incluídos com o tema são fornecidos no formato TOML, pois é a sintaxe predefinida do Hugo. Sinta-se à vontade para converter a sua configuração para YAML ou JSON, se desejar.

A configuração predefinida do tema está documentada em cada ficheiro para que possa ajustar livremente as definições de acordo com as suas necessidades.

{{< alert >}}
Conforme descrito nas [instruções de instalação]({{< ref "/docs/installation#configurar-ficheiros-de-configuração-do-tema" >}}), deve ajustar a configuração do seu tema modificando os ficheiros na pasta `config/_default/` do seu projeto Hugo e eliminar o ficheiro `hugo.toml` na raiz do seu projeto.
{{< /alert >}}

## Configuração do site

As variáveis de configuração padrão do Hugo são respeitadas em todo o tema, no entanto, há algumas coisas específicas que devem ser configuradas para a melhor experiência.

A configuração do site é gerida através do ficheiro `config/_default/hugo.toml`. A tabela abaixo descreve todas as definições que o Blowfish aproveita.

Note que os nomes de variáveis fornecidos nesta tabela utilizam notação de ponto para simplificar a estrutura de dados TOML (ou seja, `outputs.home` refere-se a `[outputs] home`).

<!-- prettier-ignore-start -->
| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `theme` | `"blowfish"` | Ao utilizar Módulos Hugo, este valor de configuração deve ser removido. Para todos os outros tipos de instalação, isto deve ser definido como `blowfish` para que o tema funcione. |
| `baseURL` | _Não definido_ | O URL para a raiz do site. |
| `defaultContentLanguage` | `"en"` | Este valor determina o idioma predefinido dos componentes do tema e do conteúdo. Consulte a secção [idioma e i18n](#idioma-e-i18n) abaixo para códigos de idioma suportados. |
| `enableRobotsTXT` | `true` | Quando ativado, um ficheiro `robots.txt` será criado na raiz do site que permite que os motores de busca rastreiem todo o site. Se preferir fornecer o seu próprio `robots.txt` pré-fabricado, defina como `false` e coloque o seu ficheiro no diretório `static`. Para controlo completo, pode fornecer um [layout personalizado]({{< ref "content-examples#layouts-personalizados" >}}) para gerar este ficheiro. |
| `pagination.pagerSize` | `10` | O número de artigos listados em cada página da lista de artigos. |
| `summaryLength` | `0` | O número de palavras utilizadas para gerar o resumo do artigo quando não é fornecido no [front matter]({{< ref "front-matter" >}}). Um valor de `0` utilizará a primeira frase. Este valor não tem efeito quando os resumos estão ocultos. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | Os formatos de saída gerados para o site. O Blowfish requer HTML, RSS e JSON para que todos os componentes do tema funcionem corretamente. |
| `permalinks` | _Não definido_ | Consulte a [documentação do Hugo](https://gohugo.io/configuration/permalinks/) para configuração de permalinks. |
| `taxonomies` | _Não definido_ | Consulte a secção [Organização do conteúdo]({{< ref "getting-started#organização-do-conteúdo" >}}) para configuração de taxonomias. |
<!-- prettier-ignore-end -->

## Miniaturas

O Blowfish foi construído para facilitar a adição de suporte visual aos seus artigos. Se está familiarizado com a estrutura de artigos do Hugo, basta colocar um ficheiro de imagem (quase todos os formatos são suportados, mas recomendamos `.png` ou `.jpg`) que comece com `feature*` dentro da pasta do seu artigo. E é isso, o Blowfish poderá utilizar a imagem tanto como miniatura dentro do seu site quanto para cartões <a target="_blank" href="https://oembed.com/">oEmbed</a> em plataformas sociais.

[Aqui]({{< ref "thumbnails" >}}) também há um guia com mais informações e um [exemplo]({{< ref "thumbnail_sample" >}}) se quiser ver como fazer.

## Idioma e i18n

O Blowfish está otimizado para sites totalmente multilingues e os recursos do tema são traduzidos para vários idiomas por predefinição. A configuração de idioma permite gerar múltiplas versões do seu conteúdo para fornecer uma experiência personalizada aos seus visitantes no seu idioma nativo.

O tema atualmente suporta os seguintes idiomas por predefinição:

| Idioma | Código |
| --- | --- |
| Árabe | `ar` |
| Basco | `eu` |
| Búlgaro | `bg` |
| Bengali | `bn` |
| Catalão | `ca` |
| Checo | `cs` |
| Dinamarquês | `da` |
| Alemão | `de` |
| Inglês | `en` |
| Esperanto | `eo` |
| Espanhol (Espanha) | `es` |
| Sueco | `sv` |
| Finlandês | `fi` |
| Francês | `fr` |
| Galego | `gl` |
| Hebraico | `he` |
| Croata | `hr` |
| Húngaro | `hu` |
| Indonésio | `id` |
| Italiano | `it` |
| Japonês | `ja` |
| Coreano | `ko` |
| Norueguês bokmål | `nb` |
| Holandês | `nl` |
| Persa | `fa` |
| Polaco | `pl` |
| Português (Brasil) | `pt-br` |
| Português (Portugal) | `pt-pt` |
| Romeno | `ro` |
| Russo | `ru` |
| Tailandês | `th` |
| Turco | `tr` |
| Ucraniano | `uk` |
| Vietnamita | `vi` |
| Chinês simplificado (China) | `zh-cn` |
| Chinês tradicional (Taiwan) | `zh-tw` |

As traduções predefinidas podem ser substituídas criando um ficheiro personalizado em `i18n/[code].yaml` contendo as strings de tradução. Também pode utilizar este método para adicionar novos idiomas. Se quiser partilhar uma nova tradução com a comunidade, por favor [abra um pull request](https://github.com/nunocoracao/blowfish/pulls).

### Citações da página 404

A página 404 apresenta uma citação de filme aleatória no idioma ativo do site. Pode substituir as citações incluídas adicionando um ficheiro `data/quotes404.json` ao seu site. Cada item precisa de `line` e `source`; utilize `lang` para indicar um idioma. Os códigos de idioma podem ser completos, como `pt-PT`, ou de base, como `pt`. As citações sem `lang` são tratadas como inglesas, por compatibilidade com versões anteriores.

```json
[
  {
    "lang": "en",
    "line": "You shall not pass!",
    "source": "The Fellowship of the Ring (2001)"
  },
  {
    "lang": "pt-PT",
    "line": "Não passarás!",
    "source": "The Fellowship of the Ring (2001)"
  }
]
```

O Blowfish procura uma correspondência exata do idioma, depois o idioma de base e, por fim, o inglês. Se nada estiver disponível, escolhe uma qualquer das citações configuradas.

### Configuração

Para ser o mais flexível possível, um ficheiro de configuração de idioma precisa de ser criado para cada idioma no site. Por predefinição, o Blowfish inclui uma configuração de idioma em inglês em `config/_default/languages.en.toml`.

O ficheiro predefinido pode ser utilizado como modelo para criar idiomas adicionais, ou renomeado se deseja escrever o seu site num idioma diferente do inglês. Simplesmente nomeie o ficheiro utilizando o formato `languages.[language-code].toml`.

{{< alert >}}
**Nota:** Certifique-se de que o parâmetro `defaultContentLanguage` na [configuração do site](#configuração-do-site) corresponda ao código de idioma no nome do ficheiro de configuração de idioma.
{{< /alert >}}

#### Global

<!-- prettier-ignore-start -->
| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `locale` | `"en"` | O código de idioma do Hugo para este ficheiro. Pode ser um idioma de nível superior (ou seja, `en`) ou uma subvariante (ou seja, `en-au`) e deve corresponder ao código de idioma no nome do ficheiro. O Hugo espera que este valor esteja sempre em minúsculas. Para HTML conforme com as normas, defina o parâmetro `isoCode`, que distingue maiúsculas de minúsculas. |
| `label` | `"English"` | O nome do idioma. |
| `weight` | `1` | O peso determina a ordem dos idiomas ao gerar sites multilingues. |
| `title` | `"Blowfish"` | O título do site. É apresentado no cabeçalho e no rodapé. |
<!-- prettier-ignore-end -->

#### Params

<!-- prettier-ignore-start -->
| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `params.displayName` | `"EN"` | O nome utilizado quando o idioma aparece no site. |
| `params.isoCode` | `"en"` | O código ISO do idioma para os metadados HTML. Pode ser um idioma de nível superior (ou seja, `en`) ou uma subvariante (ou seja, `en-AU`). |
| `params.rtl` | `false` | Se este é um idioma RTL. Defina como `true` para dispor o conteúdo da direita para a esquerda. O Blowfish suporta em pleno a utilização simultânea de idiomas RTL e LTR e adapta-se dinamicamente a ambos. |
| `params.dateFormat` | `"2 January 2006"` | Como as datas são formatadas neste idioma. Consulte a [documentação do Hugo](https://gohugo.io/functions/time/format/#layout-string) para os formatos aceites. |
| `params.logo` | _Não definido_ | O caminho relativo para o ficheiro do logótipo do site dentro da pasta `assets/`. O ficheiro deve ser fornecido com resolução 2x e pode ter quaisquer dimensões. |
| `params.secondaryLogo` | _Não definido_ | O caminho relativo para o ficheiro do logótipo secundário do site dentro da pasta `assets/`. O ficheiro deve ser fornecido com resolução 2x e pode ter quaisquer dimensões. Deve ter um esquema de cores invertido ou contrastante em relação a `logo`. Se definido, este logótipo é mostrado quando os utilizadores saem do modo definido em `defaultAppearance`. |
| `params.description` | _Não definido_ | A descrição do site. É utilizada nos metadados do site. |
| `params.copyright` | _Não definido_ | Uma string Markdown para a mensagem de direitos de autor no rodapé do site. Pode incluir o marcador { year } para inserir dinamicamente o ano atual. Se não for fornecida, o Blowfish gera automaticamente uma mensagem de direitos de autor com o `title` do site. |

<!-- prettier-ignore-end -->

##### Autor

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `params.author.name` | _Não definido_ | O nome do autor. É apresentado no rodapé dos artigos e na página inicial quando é utilizado o layout de perfil. |
| `params.author.email` | _Não definido_ | O email do autor. É utilizado se a funcionalidade de resposta por email estiver ativa. |
| `params.author.image` | _Não definido_ | Caminho para a imagem do autor. A imagem deve ter uma proporção de 1:1. Pode ser colocada na pasta `assets/` do site ou ser um URL externo. |
| `params.author.imageQuality` | `96` | A imagem do autor é tratada como uma imagem de "alta qualidade" para minimizar artefactos na página inicial. Intervalo de valores: 1-100. |
| `params.author.headline` | _Não definido_ | Uma string Markdown com o lema do autor. É apresentada na página inicial de perfil, por baixo do nome do autor. |
| `params.author.bio` | _Não definido_ | Uma string Markdown com a biografia do autor. É apresentada no rodapé dos artigos. |
| `params.author.links` | _Não definido_ | As ligações a apresentar junto aos detalhes do autor. O ficheiro de configuração contém ligações de exemplo que basta descomentar para ativar. As ligações são apresentadas pela ordem em que aparecem no array. Pode adicionar ligações personalizadas fornecendo os ícones SVG correspondentes em `assets/icons/`. |
<!-- prettier-ignore-end -->

### Redirecionamento de idioma no navegador

O Blowfish pode, opcionalmente, redirecionar os visitantes para a tradução correspondente de uma página, inteiramente no navegador. A funcionalidade está desativada por predefinição, não precisa de nenhum componente no servidor e utiliza `localStorage` em vez de cookies para recordar o idioma escolhido na lista de idiomas existente.

Quando ativo, o redirecionamento pelo idioma do navegador é executado, por predefinição, apenas nas páginas iniciais. Se nenhum dos idiomas do navegador do visitante corresponder a uma tradução disponível, o Blowfish pode redirecionar para `fallbackLanguage`, desde que essa tradução exista. Se `fallbackLanguage` não estiver definido, o Blowfish utiliza o idioma de conteúdo predefinido do Hugo. Um idioma escolhido manualmente na lista é guardado e tem preferência nas visitas seguintes, quando a página atual tem um URL traduzido correspondente.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menus

O Blowfish também suporta configurações de menu específicas de cada idioma. Os ficheiros de configuração de menus seguem o mesmo formato de nome do ficheiro de idiomas. Basta indicar o código de idioma no nome do ficheiro para que o Hugo saiba a que idioma se refere.

Os ficheiros de configuração de menus têm nomes no formato `menus.[language-code].toml`. Certifique-se sempre de que o código de idioma utilizado na configuração de menus corresponde ao da configuração de idiomas.

A secção [Primeiros Passos]({{< ref "getting-started#menus" >}}) explica melhor a estrutura deste ficheiro. Também pode consultar a [documentação de menus do Hugo](https://gohugo.io/content-management/menus/) para mais exemplos de configuração.

## Parâmetros do tema

O Blowfish fornece um grande número de parâmetros de configuração que controlam como o tema funciona. A tabela abaixo descreve todos os parâmetros disponíveis no ficheiro `config/_default/params.toml`.

Muitas das predefinições de artigos podem ser substituídas por artigo, especificando-as no front matter. Consulte a secção [Front Matter]({{< ref "front-matter" >}}) para mais detalhes.

<!-- prettier-ignore-start -->

### Global

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | O esquema de cores do tema a utilizar. Valores válidos são `blowfish` (predefinição), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` e `one-light`. Consulte a secção [Esquemas de cores]({{< ref "getting-started#esquemas-de-cores" >}}) para mais detalhes. |
| `defaultAppearance` | `"light"` | A aparência predefinida do tema, `light` ou `dark`. |
| `autoSwitchAppearance` | `true` | Se a aparência do tema muda automaticamente de acordo com a preferência do sistema operativo do visitante. Defina como `false` para forçar o site a utilizar sempre `defaultAppearance`. |
| `enableA11y` | `false` | Se o botão de acessibilidade está ativo. |
| `enableSearch` | `true` | Se a pesquisa no site está ativa. Defina como `true` para ativar a pesquisa. Note que a funcionalidade depende de `outputs.home` estar corretamente definido na [configuração do site](#configuração-do-site). Para pesquisar antes com o índice do próprio Hugo, que é carregado em pequenas partes e se adequa a sites grandes, defina `enable = true` em `[search]` no `hugo.toml`. Requer o Hugo 0.173 ou posterior, ainda é experimental no Hugo e pesquisa apenas no idioma atual. As páginas com `excludeFromSearch` ficam fora dos resultados, mas o seu texto permanece nos ficheiros do índice. |
| `requireConsent` | `false` | Retém os analytics e o Firebase até o leitor aceitar. Consulte [Pedir consentimento]({{< ref "partials#pedir-consentimento" >}}). |
| `enableCodeCopy` | `false` | Se os botões para copiar para a área de transferência estão ativos nos blocos `<code>`. O parâmetro `highlight.noClasses` tem de estar definido como `false` para que a cópia de código funcione corretamente. Leia mais sobre [outros ficheiros de configuração](#outros-ficheiros-de-configuração) abaixo. |
| `enableStructuredBreadcrumbs` | `false` | Se deve ser adicionada uma [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) para SEO. NÃO ative esta opção se o caminho do seu conteúdo não corresponder ao URL, ou seja, com [definições de URL](https://gohugo.io/content-management/urls/) complexas. |
| `enableStyledScrollbar` | `true` | Se a barra de scroll estilizada do tailwind-scrollbar está ativa. Defina como `false` para utilizar a barra de scroll predefinida do navegador. |
| `replyByEmail` | `false` | Se a ligação para responder por email é mostrada a seguir ao artigo. O parâmetro `params.author.email` tem de estar definido em `config/_default/languages.en.toml`. |
| `forgejoDefaultServer` | `"https://codeberg.org"` | O parâmetro `server` predefinido para o shortcode `forgejo`. |
| `giteaDefaultServer` | `"https://git.fsfe.org"` | O parâmetro `server` predefinido para o shortcode `gitea`. |
| `mainSections` | _Não definido_ | As secções a apresentar na lista de artigos recentes. Se não for definido, é utilizada a secção com mais artigos. |
| `showViews` | _Não definido_ | Se as visualizações de artigos e listas são apresentadas. Requer a integração com o Firebase, ver abaixo. |
| `showLikes` | _Não definido_ | Se os gostos de artigos e listas são apresentados. Requer a integração com o Firebase, ver abaixo. |
| `robots` | _Não definido_ | String que indica como os robôs devem tratar o seu site. Se definida, é incluída no cabeçalho da página. Consulte a [documentação do Google](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) para valores válidos. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Controla a ordem de prioridade da meta description HTML. Valores válidos são `summary`, `description` e `site`. Utilize `["description", "summary", "site"]` se quiser que a `description` do front matter tenha precedência sobre `summary`. |
| `seo.disableTitleSuffix` | `false` | Remove o sufixo com o título do site (` · Site Title`) das etiquetas HTML `<title>` e `<meta name="title">` em todas as páginas exceto a inicial, deixando apenas o título da página. |
| `disableImageZoom` | `false` | Desativa o zoom em todas as imagens do site. |
| `disableImageOptimization` | `false` | Desativa o redimensionamento e a otimização em todas as imagens do site, exceto nas que utilizam sintaxe Markdown (`![](image.jpg)`). |
| `disableImageOptimizationMD` | `false` | Desativa o redimensionamento e a otimização apenas nas imagens que utilizam sintaxe Markdown (`![](image.jpg)`). |
| `enableWebP` | `true` | Converte para WebP as imagens JPEG, PNG, TIFF e BMP redimensionadas. Defina como `false` para manter o formato original. |
| `backgroundImageWidth` | `1200` | Largura (em píxeis) para a qual as imagens de fundo são redimensionadas. |
| `disableTextInHeader` | `false` | Desativa o texto no cabeçalho, útil para cabeçalhos baseados num logótipo. |
| `defaultBackgroundImage` | _Não definido_ | Imagem de fundo predefinida para o layout de página inicial `background` e para o estilo hero `background`. |
| `backgroundCanvas` | `false` | Com `true`, apresenta `defaultBackgroundImage` como um fundo fixo que ocupa toda a janela, atrás de todas as páginas. As páginas cujo hero desenha o seu próprio fundo fixo (por exemplo, o estilo hero `background` com uma imagem de destaque) suprimem automaticamente este fundo, e os heroes deixam de recorrer a `defaultBackgroundImage`, uma vez que o fundo já a mostra. |
| `defaultFeaturedImage` | _Não definido_ | Imagem de fundo predefinida para todas as imagens `featured` dos artigos. É substituída por uma imagem `featured` local. |
| `defaultSocialImage` | _Não definido_ | Imagem predefinida para partilha nas redes sociais (Open Graph e Twitter). É substituída por uma imagem `feature` local. |
| `hotlinkFeatureImage` | `false` | Liga diretamente a imagens externas nas imagens de destaque e nos cartões dos artigos. Essas imagens não são processadas pelo Hugo. |
| `imagePosition` | _Não definido_ | Define a posição da imagem predefinida através do atributo `object-position`. Os valores válidos são os especificados na [documentação MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it). |
| `imageFit` | `cover` | Como a imagem hero preenche o espaço. `cover` recorta a imagem para o preencher, `contain` mostra a imagem inteira. |
| `thumbnailAspectRatio` | `"1.5"` | Proporção das miniaturas nos cartões, em número. Por exemplo, `"1.0"` para quadrados ou `"1.777"` para 16:9. |
| `imagePositionFeature` | `imagePosition` | Igual a `imagePosition`, para miniaturas em listas e cartões. |
| `imageFitFeature` | `cover` | Igual a `imageFit`, para miniaturas em listas e cartões. |
| `highlightCurrentMenuArea` | _Não definido_ | Assinala as entradas do menu principal quando estão selecionadas. |
| `smartTOC` | _Não definido_ | Ativa o índice inteligente, que realça os itens visíveis no ecrã. |
| `smartTOCHideUnfocusedChildren` | _Não definido_ | Quando o índice inteligente está ativo, oculta os níveis mais profundos do índice que não estão em foco. |
| `fingerprintAlgorithm` | `"sha512"` | Algoritmo de hash para o fingerprinting dos ficheiros CSS/JS, que evita problemas com a cache do navegador. Valores válidos são `sha512` (predefinição), `sha384` e `sha256`. |
| `inlineCSS` | `false` | Escreve a folha de estilos num elemento `<style>` dentro do `<head>` em vez de a ligar, o que elimina um pedido que bloqueia a renderização. Todas as páginas ficam maiores e o CSS deixa de ficar em cache entre páginas. Se existir uma Content Security Policy, esta tem de permitir estilos inline, e os caminhos `url()` relativos em `custom.css` são resolvidos a partir da página. O `appearance.js` continua a bloquear de propósito: adiá-lo faria surgir por instantes o esquema de cores errado. |
| `languageRedirect.enabled` | `false` | Ativa os redirecionamentos de idioma no navegador para sites multilingues. Desativado por predefinição, por compatibilidade com versões anteriores. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | A chave de `localStorage` utilizada para guardar o idioma escolhido manualmente na lista. |
| `languageRedirect.fallbackLanguage` | Idioma de conteúdo predefinido do Hugo | Idioma para o qual redirecionar quando nenhum idioma do navegador corresponde e a página atual tem tradução nesse idioma. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Limita os redirecionamentos pelo idioma do navegador à página inicial do idioma predefinido, para não surpreender os visitantes que abrem ligações diretas, incluindo ligações para a página inicial de outro idioma. |
| `languageRedirect.storedLanguageRedirect` | `true` | Permite que o idioma escolhido manualmente, e guardado, redirecione as páginas para a tradução correspondente, quando existe. |

### Cabeçalho

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `header.layout` | `"basic"` | Define o cabeçalho de todo o site. Os valores suportados são `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` e `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Define a apresentação do menu em dispositivos móveis. Defina como `"dropdown"` para um menu compacto ancorado por baixo do cabeçalho. |

### Rodapé

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `footer.showMenu` | `true` | Mostra/oculta o menu do rodapé, que pode ser configurado na secção `[[footer]]` do ficheiro `config/_default/menus.en.toml`. |
| `footer.showCopyright` | `true` | Se a mensagem de direitos de autor é mostrada no rodapé do site. Note que a mensagem em si pode ser personalizada com o parâmetro `copyright` na [configuração de idiomas](#idioma-e-i18n). |
| `footer.showThemeAttribution` | `true` | Se a atribuição do tema ("criado por") é mostrada no rodapé do site. Se optar por desativar esta mensagem, considere atribuir o tema noutro local do seu site (por exemplo, na página "sobre"). |
| `footer.showAppearanceSwitcher` | `true` | Se o botão para mudar a aparência é mostrado no rodapé do site. A preferência do visitante é guardada no armazenamento local do navegador. |
| `footer.showScrollToTop` | `true` | Com `true`, é apresentada a seta para voltar ao topo. |

### Página inicial

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | O layout da página inicial. Valores válidos são `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` ou `custom`. Com `custom`, tem de fornecer o seu próprio layout criando um ficheiro `/layouts/partials/home/custom.html`. Consulte a secção [Layout da Página Inicial]({{< ref "homepage-layout" >}}) para mais detalhes. |
| `homepage.layoutSwitcher` | `false` | Apresenta um seletor interativo para pré-visualizar, na própria página, os layouts de página inicial integrados. Destina-se a demonstrações e revisões de design, pois renderiza todos os layouts. |
| `homepage.homepageImage` | _Não definido_ | Imagem a utilizar nos layouts `hero` e `card`. Pode ser uma imagem local do diretório de assets ou o URL de uma imagem externa. Consulte a secção [Layout da Página Inicial]({{< ref "homepage-layout" >}}) para mais detalhes. |
| `homepage.showRecent` | `false` | Se a lista de artigos recentes é apresentada na página inicial. |
| `homepage.showRecentItems` | 5 | Quantos artigos apresentar se `showRecent` for `true`. Se o valor for 0 ou não estiver definido, são apresentados 5 artigos. |
| `homepage.showMoreLink` | `false` | Se é apresentada, no fim dos artigos, uma ligação "mostrar mais" que leva o utilizador para um local predefinido. |
| `homepage.showMoreLinkDest` | `/posts/` | O destino do botão "mostrar mais". |
| `homepage.cardView` | `false` | Apresenta os artigos recentes como uma galeria de cartões. |
| `homepage.cardViewScreenWidth` | `false` | Alarga a galeria de cartões dos artigos recentes para ocupar toda a largura disponível. |
| `homepage.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grelha de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |
| `homepage.showRecentTitle` | `true` | Mostra o título por cima dos artigos recentes. Quando está desativado, os leitores de ecrã continuam a anunciá-lo. |
| `homepage.layoutBackgroundBlur` | `false` | Desfoca a imagem de fundo do layout da página inicial à medida que se faz scroll. |
| `homepage.disableHeroImageFilter` | `false` | Se o filtro de imagem no fundo da página inicial é desativado. |

### Artigo

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `article.showDate` | `true` | Se as datas dos artigos são apresentadas. |
| `article.showViews` | `false` | Se as visualizações dos artigos são apresentadas. Requer a integração com o Firebase, ver abaixo. |
| `article.showLikes` | `false` | Se os gostos dos artigos são apresentados. Requer a integração com o Firebase, ver abaixo. |
| `article.showDateOnlyInArticle` | `false` | Mostra a data dentro do artigo, mesmo que não seja apresentada nas listas e nos cartões de artigos. |
| `article.showDateUpdated` | `false` | Se as datas de atualização dos artigos são apresentadas. |
| `article.showAuthor` | `true` | Se a caixa do autor é apresentada no rodapé do artigo. |
| `article.showAuthorBottom` | `false` | As caixas de autor são apresentadas na parte inferior de cada página em vez do topo. |
| `article.showHero` | `false` | Se a imagem em miniatura é mostrada como imagem hero em cada página de artigo. |
| `article.heroStyle` | _Não definido_ | Estilo de apresentação da imagem hero. As opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Desfoca a imagem de fundo do heroStyle `background` dos artigos à medida que se faz scroll. Só é utilizado quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `article.layoutBackgroundBlurStyle` | `fade` | As opções válidas são `fade` (a imagem hero desvanece à medida que se faz scroll) ou `classic` (um painel desfocado fica fixo atrás de toda a página). Só é utilizado quando `heroStyle` é `background` e `layoutBackgroundBlur` está ativo. |
| `article.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Só é utilizado quando `heroStyle` é `background`. |
| `article.contentWidth` | `prose` | Largura do texto do artigo. As opções válidas são: `prose` (largura confortável para leitura), `wide`, `full`. |
| `article.contentAlign` | `center` | Posição do texto do artigo em páginas sem índice. As opções válidas são: `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Se as migalhas de pão são apresentadas no cabeçalho do artigo. |
| `article.showDraftLabel` | `true` | Se a indicação de rascunho é mostrada junto aos artigos quando o site é gerado com `--buildDrafts`. |
| `article.showEdit` | `false` | Se a ligação para editar o conteúdo do artigo é apresentada. |
| `article.editURL` | _Não definido_ | Quando `article.showEdit` está ativo, o URL para a ligação de edição. |
| `article.editAppendPath` | `true` | Quando `article.showEdit` está ativo, se o caminho para o artigo atual deve ser anexado ao URL definido em `article.editURL`. |
| `article.seriesOpened` | `false` | Se o módulo de série é apresentado aberto por predefinição. |
| `article.showHeadingAnchors` | `true` | Se as ligações de âncora são apresentadas junto aos cabeçalhos dentro dos artigos. |
| `article.showPagination` | `true` | Se as ligações para o artigo anterior/próximo são apresentadas no rodapé do artigo. |
| `article.invertPagination` | `false` | Se a direção das ligações para o artigo anterior/próximo é invertida. |
| `article.showReadingTime` | `true` | Se os tempos de leitura dos artigos são apresentados. |
| `article.showReadingProgress` | `false` | Com `true`, é apresentada uma barra de progresso de leitura no topo dos artigos. |
| `article.showTableOfContents` | `false` | Se o índice é apresentado nos artigos. |
| `article.showRelatedContent` | `false` | Apresenta conteúdo relacionado em cada artigo. Pode exigir configuração adicional no seu `hugo.toml`. Se quiser ativar esta funcionalidade, consulte o `hugo.toml` do tema e copie todas as entradas _related_ relevantes. Consulte também a [documentação do Hugo](https://gohugo.io/content-management/related/) sobre conteúdo relacionado. |
| `article.relatedContentLimit` | `3` | Número máximo de artigos relacionados a apresentar se `showRelatedContent` estiver ativo. |
| `article.showTaxonomies` | `false` | Se todas as taxonomias relacionadas com o artigo são apresentadas. |
| `article.showCategories` | `true` | Se as taxonomias `category` são apresentadas. Requer `showTaxonomies` definido como `true`. |
| `article.showTags` | `true` | Se as taxonomias `tag` são apresentadas. Requer `showTaxonomies` definido como `true`. |
| `article.showCategoriesInSecondaryColor` | `false` | Mostra os badges da taxonomia `category` numa cor secundária, para que o utilizador distinga melhor as categorias das tags. Requer `showTaxonomies` definido como `true`. |
| `article.showAuthorsBadges` | `false` | Se as taxonomias `authors` são apresentadas no cabeçalho do artigo ou da lista. Requer a configuração de `multiple authors` e a taxonomia `authors`. Consulte [esta página]({{< ref "multi-author" >}}) para mais detalhes sobre como configurar essa funcionalidade. |
| `article.showWordCount` | `true` | Se a contagem de palavras dos artigos é apresentada. |
| `article.showComments` | `false` | Se o [partial de comentários]({{< ref "partials#comentários" >}}) é incluído após o rodapé do artigo. |
| `article.sharingLinks` | _Não definido_ | Que ligações de partilha apresentar no final de cada artigo. Quando não fornecido, ou definido como `false`, nenhuma ligação é apresentada. Os valores disponíveis são: "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" e "whatsapp". |
| `article.showZenMode` | `false` | Ativa o modo de leitura Zen nos artigos. |
| `article.externalLinkForceNewTab` | `true` | Se as ligações externas em Markdown abrem num novo separador. Quando abrem, incluem a nota "(abre num novo separador)", visível apenas para leitores de ecrã. Esta definição abrange as ligações em Markdown; as ligações do próprio tema que abrem um novo separador, como os cartões de repositórios e o rodapé, incluem sempre essa nota. |

### Lista

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `list.showHero` | `false` | Se a imagem em miniatura é mostrada como imagem hero em cada página de lista. |
| `list.heroStyle` | _Não definido_ | Estilo de apresentação da imagem hero. As opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Desfoca a imagem de fundo do heroStyle `background` das listas à medida que se faz scroll. Só é utilizado quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `list.layoutBackgroundBlurStyle` | `fade` | As opções válidas são `fade` (a imagem hero desvanece à medida que se faz scroll) ou `classic` (um painel desfocado fica fixo atrás de toda a página). Só é utilizado quando `heroStyle` é `background` e `layoutBackgroundBlur` está ativo. |
| `list.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Só é utilizado quando `heroStyle` é `background`. |
| `list.showBreadcrumbs` | `false` | Se as migalhas de pão são apresentadas no cabeçalho das páginas de lista. |
| `list.showTableOfContents` | `false` | Se o índice é apresentado nas páginas de lista. |
| `list.showSummary` | `false` | Se os resumos dos artigos são apresentados nas páginas de lista. Se o resumo não for fornecido no [front matter]({{< ref "front-matter" >}}), é gerado automaticamente com o parâmetro `summaryLength` da [configuração do site](#configuração-do-site). |
| `list.showDescription` | `false` | Mostra a `description` do artigo em vez do resumo. Os artigos sem descrição mostram o resumo quando `showSummary` está ativo. |
| `list.showViews` | `false` | Se as visualizações das listas são apresentadas. Requer a integração com o Firebase, ver abaixo. |
| `list.showLikes` | `false` | Se os gostos das listas são apresentados. Requer a integração com o Firebase, ver abaixo. |
| `list.showCards` | `false` | Se cada artigo é apresentado como um cartão ou como simples texto em linha. |
| `list.orderByWeight` | `false` | Se os artigos são ordenados por [peso](https://gohugo.io/methods/page/weight/). |
| `list.groupByYear` | `true` | Se os artigos são agrupados por ano nas páginas de lista. |
| `list.cardView` | `false` | Apresenta as listas como uma galeria de cartões. |
| `list.cardViewScreenWidth` | `false` | Alarga as galerias de cartões nas listas para ocuparem toda a largura disponível. |
| `list.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grelha de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |
| `list.includeSubsections` | `false` | Lista os artigos de todas as secções aninhadas, dos mais recentes aos mais antigos, em vez das próprias secções. |
| `list.constrainItemsWidth` | `false` | Limita a largura dos itens a `prose` para facilitar a leitura. Útil quando não há imagens de destaque. |
| `list.featureImageHover` | `false` | Adiciona uma transição de zoom subtil quando o visitante passa o rato sobre um cartão de artigo ou de conteúdo relacionado. Cada página pode substituir esta definição com `featureImageHover` no front matter. |

### Sitemap

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Tipos de conteúdo a excluir do ficheiro `/sitemap.xml` gerado. Consulte a [documentação do Hugo](https://gohugo.io/methods/page/kind/) para os valores aceites. |

### Taxonomia

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Se o número de artigos de cada termo é apresentado na lista da taxonomia. |
| `taxonomy.showHero` | `false` | Se a imagem em miniatura é mostrada como imagem hero em cada página de taxonomia. |
| `taxonomy.heroStyle` | _Não definido_ | Estilo de apresentação da imagem hero. As opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Desfoca a imagem de fundo do heroStyle `background` das taxonomias à medida que se faz scroll. Só é utilizado quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | As opções válidas são `fade` (a imagem hero desvanece à medida que se faz scroll) ou `classic` (um painel desfocado fica fixo atrás de toda a página). Só é utilizado quando `heroStyle` é `background` e `layoutBackgroundBlur` está ativo. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Só é utilizado quando `heroStyle` é `background`. |
| `taxonomy.showBreadcrumbs` | `false` | Se as migalhas de pão são apresentadas no cabeçalho da taxonomia. |
| `taxonomy.showViews` | `false` | Se as visualizações dos artigos são apresentadas. Requer a integração com o Firebase, ver abaixo. |
| `taxonomy.showLikes` | `false` | Se os gostos dos artigos são apresentados. Requer a integração com o Firebase, ver abaixo. |
| `taxonomy.showTableOfContents` | `false` | Se o índice é apresentado nas taxonomias. |
| `taxonomy.cardView` | `false` | Apresenta as listas como uma galeria de cartões. |
| `taxonomy.showArticles` | `false` | Mostra cada termo com os seus três artigos mais recentes. |
| `taxonomy.orderByCount` | `false` | Ordena os termos por número de artigos em vez de por nome. |

### Termo

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `term.showHero` | `false` | Se a imagem em miniatura é mostrada como imagem hero em cada página de termo. |
| `term.heroStyle` | _Não definido_ | Estilo de apresentação da imagem hero. As opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Desfoca a imagem de fundo do heroStyle `background` dos termos à medida que se faz scroll. Só é utilizado quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `term.layoutBackgroundBlurStyle` | `fade` | As opções válidas são `fade` (a imagem hero desvanece à medida que se faz scroll) ou `classic` (um painel desfocado fica fixo atrás de toda a página). Só é utilizado quando `heroStyle` é `background` e `layoutBackgroundBlur` está ativo. |
| `term.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Só é utilizado quando `heroStyle` é `background`. |
| `term.showBreadcrumbs` | `false` | Se as migalhas de pão são apresentadas no cabeçalho do termo. |
| `term.showViews` | `false` | Se as visualizações dos artigos são apresentadas. Requer a integração com o Firebase, ver abaixo. |
| `term.showLikes` | `false` | Se os gostos dos artigos são apresentados. Requer a integração com o Firebase, ver abaixo. |
| `term.showTableOfContents` | `true` | Se o índice é apresentado nas páginas de termo. |
| `term.groupByYear` | `false` | Se os artigos são agrupados por ano nas páginas de termo. |
| `term.cardView` | `false` | Apresenta as listas como uma galeria de cartões. |
| `term.cardViewScreenWidth` | `false` | Alarga as galerias de cartões nas listas para ocuparem toda a largura disponível. |
| `term.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grelha de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |

### Firebase

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `firebase.apiKey` | _Não definido_ | apiKey do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.authDomain` | _Não definido_ | authDomain do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.projectId` | _Não definido_ | projectId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.storageBucket` | _Não definido_ | storageBucket do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.messagingSenderId` | _Não definido_ | messagingSenderId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.appId` | _Não definido_ | appId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |
| `firebase.measurementId` | _Não definido_ | measurementId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase no Blowfish. |

### Fathom Analytics

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `fathomAnalytics.site` | _Não definido_ | O código do site gerado pelo Fathom Analytics. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `fathomAnalytics.domain` | _Não definido_ | Se utilizar um domínio personalizado com o Fathom Analytics, indique-o aqui para servir o `script.js` a partir desse domínio. |

### Umami Analytics

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _Não definido_ | O código do site gerado pelo Umami Analytics. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `umamiAnalytics.domain` | _Não definido_ | Se utilizar um domínio personalizado com o Umami Analytics, indique-o aqui para servir o `script.js` a partir desse domínio. |
| `umamiAnalytics.dataDomains` | _Não definido_ | Indique aqui os domínios se quiser que o rastreador seja executado apenas em alguns. É uma lista de nomes de domínio separados por vírgulas, por exemplo "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | O nome do `script.js`, que pode ser alterado para evitar bloqueadores de anúncios, é configurado pela variável de ambiente `TRACKER_SCRIPT_NAME`. |
| `umamiAnalytics.enableTrackEvent` | true | Com `true`, o rastreamento de eventos é adicionado automaticamente. Se não o quiser, defina como `false`. |
| `umamiAnalytics.integrity` | _Não definido_ | Hash SRI opcional para o script de rastreamento do Umami. Quando configurado, o script utiliza `crossorigin="anonymous"`. O servidor do script tem de suportar CORS, e o hash tem de ser atualizado sempre que o script mudar. |
| `umamiAnalytics.beforeSend` | _Não definido_ | Nome de uma função JavaScript global que o Umami chama antes de enviar os dados, para os alterar ou descartar. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para um exemplo. |

### Seline Analytics

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `selineAnalytics.token` | _Não definido_ | O token gerado pelo Seline Analytics para o site. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `selineAnalytics.enableTrackEvent` | true | Com `true`, o rastreamento de eventos é adicionado automaticamente. Se não o quiser, defina como `false`. |

### Buy Me a Coffee

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `buymeacoffee.identifier` | _Não definido_ | O identificador da conta buymeacoffee de destino. |
| `buymeacoffee.globalWidget` | _Não definido_ | Ativa o widget global do buymeacoffee. |
| `buymeacoffee.globalWidgetMessage` | _Não definido_ | Mensagem apresentada na primeira vez que um novo utilizador visita o site. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Cor do widget em formato hexadecimal. |
| `buymeacoffee.globalWidgetPosition` | _Não definido_ | Posição do widget, ou seja, "left" ou "right". |

### Ko-fi

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `kofi.identifier` | _Não definido_ | O identificador da conta kofi de destino. |
| `kofi.globalWidget` | _Não definido_ | Ativa o widget global do kofi. |
| `kofi.globalWidgetText` | `"Support me"` | O texto apresentado no botão flutuante do widget. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Cor de fundo do widget em formato hexadecimal. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Cor do texto do widget em formato hexadecimal. |

### Verificações

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `verification.google` | _Não definido_ | A string de verificação do site fornecida pela Google, a incluir nos metadados do site. |
| `verification.bing` | _Não definido_ | A string de verificação do site fornecida pelo Bing, a incluir nos metadados do site. |
| `verification.pinterest` | _Não definido_ | A string de verificação do site fornecida pelo Pinterest, a incluir nos metadados do site. |
| `verification.yandex` | _Não definido_ | A string de verificação do site fornecida pelo Yandex, a incluir nos metadados do site. |
| `verification.fediverse` | _Não definido_ | O identificador do fediverso a incluir nos metadados do site. Inclua o domínio do servidor no nome de utilizador, por exemplo `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `rssnext.feedId` | _Não definido_ | A string `feedId` do feed RSS fornecida pelo [RSSNext/Follow](https://follow.is/), a incluir em `rss.xml`. Permite reivindicar o feed RSS como seu. |
| `rssnext.userId` | _Não definido_ | A string `userId` do feed RSS fornecida pelo [RSSNext/Follow](https://follow.is/), a incluir em `rss.xml`. Permite reivindicar o feed RSS como seu. |

### Publicidade

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `advertisement.adsense` | _Não definido_ | O seu ID de editor do Google AdSense (por exemplo, `ca-pub-1234567890abcdef`). Defina este parâmetro para ativar os anúncios do AdSense no seu site. |

### Release

| Nome | Predefinição | Descrição |
| --- | --- | --- |
| `release.lookup` | `true` | Se `version="latest"` no [shortcode `button`]({{< ref "shortcodes-layout#button" >}}) é resolvido na compilação através da API do GitHub ou do Forgejo/Gitea de `repo` (release mais recente, depois a tag mais recente). Defina como `false` para compilar sem ligação à Internet. |
| `release.version` | _Não definido_ | Versão mostrada por `version="latest"` quando a consulta não devolve nada ou está desativada. |

## Outros ficheiros de configuração

O tema também inclui um ficheiro de configuração `markup.toml`. Este ficheiro contém alguns parâmetros importantes que garantem que o Hugo está corretamente configurado para gerar sites construídos com o Blowfish.

Certifique-se sempre de que este ficheiro está presente no diretório de configuração e que os valores necessários estão definidos. Não fazer isso pode fazer com que certas funcionalidades funcionem incorretamente e pode resultar em comportamento não intencional.
