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

O Blowfish é um tema altamente personalizável e usa alguns dos recursos mais recentes do Hugo para simplificar sua configuração.

O tema vem com uma configuração padrão que permite você começar com um blog básico ou site estático.

{{< alert "wand-magic-sparkles" >}}
Trabalha com um agente de programação com IA? O Blowfish inclui uma **skill para agentes** que ensina agentes como o Claude Code a instalar, configurar e trabalhar com o tema — veja a [página de instalação]({{< ref "docs/installation" >}}) para configurá-la.
{{< /alert >}}

> Os arquivos de configuração incluídos com o tema são fornecidos no formato TOML, pois é a sintaxe padrão do Hugo. Sinta-se à vontade para converter sua configuração para YAML ou JSON, se desejar.

A configuração padrão do tema está documentada em cada arquivo para que você possa ajustar livremente as configurações de acordo com suas necessidades.

{{< alert >}}
Conforme descrito nas [instruções de instalação]({{< ref "/docs/installation#configurar-arquivos-de-configuração-do-tema" >}}), você deve ajustar a configuração do seu tema modificando os arquivos na pasta `config/_default/` do seu projeto Hugo e excluir o arquivo `hugo.toml` na raiz do seu projeto.
{{< /alert >}}

## Configuração do site

As variáveis de configuração padrão do Hugo são respeitadas em todo o tema, no entanto, há algumas coisas específicas que devem ser configuradas para a melhor experiência.

A configuração do site é gerenciada através do arquivo `config/_default/hugo.toml`. A tabela abaixo descreve todas as configurações que o Blowfish aproveita.

Observe que os nomes de variáveis fornecidos nesta tabela usam notação de ponto para simplificar a estrutura de dados TOML (ou seja, `outputs.home` refere-se a `[outputs] home`).

<!-- prettier-ignore-start -->
| Nome | Padrão | Descrição |
| --- | --- | --- |
| `theme` | `"blowfish"` | Ao usar Módulos Hugo, este valor de configuração deve ser removido. Para todos os outros tipos de instalação, isso deve ser definido como `blowfish` para que o tema funcione. |
| `baseURL` | _Não definido_ | A URL para a raiz do site. |
| `defaultContentLanguage` | `"en"` | Este valor determina o idioma padrão dos componentes do tema e do conteúdo. Consulte a seção [idioma e i18n](#idioma-e-i18n) abaixo para códigos de idioma suportados. |
| `enableRobotsTXT` | `true` | Quando habilitado, um arquivo `robots.txt` será criado na raiz do site que permite que os mecanismos de busca rastreiem todo o site. Se você preferir fornecer seu próprio `robots.txt` pré-fabricado, defina como `false` e coloque seu arquivo no diretório `static`. Para controle completo, você pode fornecer um [layout personalizado]({{< ref "content-examples#layouts-personalizados" >}}) para gerar este arquivo. |
| `pagination.pagerSize` | `10` | O número de artigos listados em cada página da lista de artigos. |
| `summaryLength` | `0` | O número de palavras usadas para gerar o resumo do artigo quando não é fornecido no [front matter]({{< ref "front-matter" >}}). Um valor de `0` usará a primeira frase. Este valor não tem efeito quando os resumos estão ocultos. |
| `outputs.home` | `["HTML", "RSS", "JSON"]` | Os formatos de saída gerados para o site. O Blowfish requer HTML, RSS e JSON para que todos os componentes do tema funcionem corretamente. |
| `permalinks` | _Não definido_ | Consulte a [documentação do Hugo](https://gohugo.io/configuration/permalinks/) para configuração de permalinks. |
| `taxonomies` | _Não definido_ | Consulte a seção [Organizando conteúdo]({{< ref "getting-started#organizando-conteúdo" >}}) para configuração de taxonomias. |
<!-- prettier-ignore-end -->

## Miniaturas

O Blowfish foi construído para facilitar a adição de suporte visual aos seus artigos. Se você está familiarizado com a estrutura de artigos do Hugo, basta colocar um arquivo de imagem (quase todos os formatos são suportados, mas recomendamos `.png` ou `.jpg`) que comece com `feature*` dentro da pasta do seu artigo. E é isso, o Blowfish poderá usar a imagem tanto como miniatura dentro do seu site quanto para cartões <a target="_blank" href="https://oembed.com/">oEmbed</a> em plataformas sociais.

[Aqui]({{< ref "thumbnails" >}}) também há um guia com mais informações e um [exemplo]({{< ref "thumbnail_sample" >}}) se você quiser ver como fazer.

## Idioma e i18n

O Blowfish é otimizado para sites totalmente multilíngues e os recursos do tema são traduzidos para vários idiomas por padrão. A configuração de idioma permite gerar múltiplas versões do seu conteúdo para fornecer uma experiência personalizada aos seus visitantes em seu idioma nativo.

O tema atualmente suporta os seguintes idiomas por padrão:

| Idioma | Código |
| --- | --- |
| Árabe | `ar` |
| Basco | `eu` |
| Búlgaro | `bg` |
| Bengali | `bn` |
| Catalão | `ca` |
| Tcheco | `cs` |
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
| Polonês | `pl` |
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

As traduções padrão podem ser substituídas criando um arquivo personalizado em `i18n/[code].yaml` contendo as strings de tradução. Você também pode usar este método para adicionar novos idiomas. Se quiser compartilhar uma nova tradução com a comunidade, por favor [abra um pull request](https://github.com/nunocoracao/blowfish/pulls).

### Citações da página 404

A página 404 exibe uma citação de filme aleatória no idioma ativo do site. Você pode substituir as citações incluídas adicionando um arquivo `data/quotes404.json` ao seu site. Cada item precisa de `line` e `source`; use `lang` para indicar um idioma. Os códigos de idioma podem ser completos, como `pt-PT`, ou básicos, como `pt`. Citações sem `lang` são tratadas como inglês para compatibilidade com versões anteriores.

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

O Blowfish tenta primeiro uma correspondência exata de idioma, depois o idioma básico e, por fim, o inglês. Se nenhum estiver disponível, ele escolhe entre todas as citações configuradas.

### Configuração

Para ser o mais flexível possível, um arquivo de configuração de idioma precisa ser criado para cada idioma no site. Por padrão, o Blowfish inclui uma configuração de idioma em inglês em `config/_default/languages.en.toml`.

O arquivo padrão pode ser usado como modelo para criar idiomas adicionais, ou renomeado se você deseja escrever seu site em um idioma diferente do inglês. Simplesmente nomeie o arquivo usando o formato `languages.[language-code].toml`.

{{< alert >}}
**Nota:** Certifique-se de que o parâmetro `defaultContentLanguage` na [configuração do site](#configuração-do-site) corresponda ao código de idioma no nome do arquivo de configuração de idioma.
{{< /alert >}}

#### Global

<!-- prettier-ignore-start -->
| Nome | Padrão | Descrição |
| --- | --- | --- |
| `locale` | `"en"` | O código de idioma do Hugo para este arquivo. Pode ser um idioma de nível superior (ou seja, `en`) ou uma variante (ou seja, `en-au`) e deve corresponder ao código de idioma no nome do arquivo. O Hugo espera que este valor esteja sempre em minúsculas. Para conformidade com o HTML, defina o parâmetro `isoCode`, que diferencia maiúsculas de minúsculas. |
| `label` | `"English"` | O nome do idioma. |
| `weight` | `1` | O peso determina a ordem dos idiomas ao gerar sites multilíngues. |
| `title` | `"Blowfish"` | O título do site. Será exibido no cabeçalho e no rodapé do site. |
<!-- prettier-ignore-end -->

#### Parâmetros

<!-- prettier-ignore-start -->
| Nome | Padrão | Descrição |
| --- | --- | --- |
| `params.displayName` | `"EN"` | O nome usado quando o idioma aparece no site. |
| `params.isoCode` | `"en"` | O código de idioma ISO para os metadados HTML. Pode ser um idioma de nível superior (ou seja, `en`) ou uma variante (ou seja, `en-AU`). |
| `params.rtl` | `false` | Se este é um idioma RTL. Defina como `true` para dispor o conteúdo da direita para a esquerda. O Blowfish oferece suporte completo ao uso de idiomas RTL e LTR ao mesmo tempo e se ajusta dinamicamente a ambos. |
| `params.dateFormat` | `"2 January 2006"` | Como as datas são formatadas neste idioma. Consulte a [documentação do Hugo](https://gohugo.io/functions/time/format/#layout-string) para os formatos aceitos. |
| `params.logo` | _Não definido_ | O caminho relativo para o arquivo de logo do site dentro da pasta `assets/`. O arquivo deve ser fornecido em resolução 2x e pode ter quaisquer dimensões. |
| `params.secondaryLogo` | _Não definido_ | O caminho relativo para o arquivo de logo secundário do site dentro da pasta `assets/`. O arquivo deve ser fornecido em resolução 2x e pode ter quaisquer dimensões. Deve ter um esquema de cores invertido ou contrastante em relação a `logo`. Se definido, este logo será mostrado quando os usuários saírem do modo `defaultAppearance`. |
| `params.description` | _Não definido_ | A descrição do site. Será usada nos metadados do site. |
| `params.copyright` | _Não definido_ | Uma string Markdown para a mensagem de copyright do rodapé do site. Pode incluir o marcador { year } para inserir dinamicamente o ano atual. Se nenhuma for fornecida, o Blowfish gera automaticamente uma string de copyright usando o `title` do site. |

<!-- prettier-ignore-end -->

##### Autor

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `params.author.name` | _Não definido_ | O nome do autor. Será exibido no rodapé dos artigos e na página inicial quando o layout de perfil for usado. |
| `params.author.email` | _Não definido_ | O e-mail do autor. Será usado se o recurso de resposta por e-mail estiver habilitado. |
| `params.author.image` | _Não definido_ | Caminho para o arquivo de imagem do autor. A imagem deve ter proporção 1:1. Pode ficar na pasta `assets/` do site ou ser uma URL externa. |
| `params.author.imageQuality` | `96` | O arquivo de imagem do autor será tratado como uma imagem de "alta qualidade" para minimizar artefatos na página inicial. Intervalo de valores: 1-100. |
| `params.author.headline` | _Não definido_ | Uma string Markdown com a frase de apresentação do autor. Será exibida na página inicial de perfil, abaixo do nome do autor. |
| `params.author.bio` | _Não definido_ | Uma string Markdown com a biografia do autor. Será exibida no rodapé dos artigos. |
| `params.author.links` | _Não definido_ | Os links a exibir junto aos detalhes do autor. O arquivo de configuração contém links de exemplo que basta descomentar para ativar. A ordem de exibição é a ordem em que aparecem no array. Links personalizados podem ser adicionados fornecendo os ícones SVG correspondentes em `assets/icons/`. |
<!-- prettier-ignore-end -->

### Redirecionamento de idioma no navegador

O Blowfish pode, opcionalmente, redirecionar os visitantes para a página traduzida correspondente inteiramente no navegador. O recurso vem desabilitado por padrão, não exige nenhum componente no servidor e usa `localStorage` em vez de cookies para lembrar as escolhas feitas no menu de idiomas existente.

Quando habilitado, o redirecionamento pelo idioma do navegador funciona apenas nas páginas iniciais por padrão. Se nenhum dos idiomas do navegador do visitante corresponder a uma tradução disponível, o Blowfish pode redirecionar para `fallbackLanguage`, quando essa tradução existir. Se `fallbackLanguage` não estiver definido, o Blowfish usa o idioma de conteúdo padrão do Hugo. Um idioma escolhido manualmente no menu é guardado e tem preferência nas visitas seguintes quando a página atual tem uma URL traduzida correspondente.

```toml
[languageRedirect]
  enabled = false
  storageKey = "blowfish_preferred_language"
  # fallbackLanguage = "en"
  browserRedirectHomeOnly = true
  storedLanguageRedirect = true
```

### Menus

O Blowfish também oferece suporte a configurações de menu específicas por idioma. Os arquivos de configuração de menu seguem o mesmo formato de nome dos arquivos de idiomas. Basta incluir o código de idioma no nome do arquivo para informar ao Hugo a qual idioma ele se refere.

Os arquivos de configuração de menu são nomeados no formato `menus.[language-code].toml`. Certifique-se sempre de que o código de idioma usado na configuração de menus corresponda à configuração de idiomas.

A seção [Primeiros passos]({{< ref "getting-started#menus" >}}) explica mais sobre a estrutura desse arquivo. Você também pode consultar a [documentação de menus do Hugo](https://gohugo.io/content-management/menus/) para mais exemplos de configuração.

## Parâmetros do tema

O Blowfish fornece um grande número de parâmetros de configuração que controlam como o tema funciona. A tabela abaixo descreve todos os parâmetros disponíveis no arquivo `config/_default/params.toml`.

Muitos dos padrões de artigos podem ser substituídos por artigo, especificando-os no front matter. Consulte a seção [Front Matter]({{< ref "front-matter" >}}) para mais detalhes.

<!-- prettier-ignore-start -->

### Global

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `colorScheme` | `"blowfish"` | O esquema de cores do tema a ser usado. Valores válidos são `blowfish` (padrão), `avocado`, `burufugu`, `fire`, `ocean`, `forest`, `princess`, `neon`, `bloody`, `terminal`, `marvel`, `noir`, `autumn`, `congo`, `slate`, `github` e `one-light`. Consulte a seção [Esquemas de cores]({{< ref "getting-started#esquemas-de-cores" >}}) para mais detalhes. |
| `defaultAppearance` | `"light"` | A aparência padrão do tema, `light` ou `dark`. |
| `autoSwitchAppearance` | `true` | Se a aparência do tema muda automaticamente com base na preferência do sistema operacional do visitante. Defina como `false` para forçar o site a sempre usar `defaultAppearance`. |
| `enableA11y` | `false` | Se o botão de acessibilidade deve ser habilitado. |
| `enableSearch` | `true` | Se a busca no site está habilitada. Defina como `true` para habilitar a busca. Observe que o recurso de busca depende de `outputs.home` estar definido corretamente na [configuração do site](#configuração-do-site). Para buscar com o índice do próprio Hugo, que carrega em partes pequenas e é adequado para sites grandes, defina `enable = true` em `[search]` no `hugo.toml`. Isso requer o Hugo 0.173 ou posterior, ainda é experimental no Hugo e busca apenas no idioma atual. Páginas com `excludeFromSearch` ficam fora dos resultados, mas o texto delas permanece nos arquivos do índice. |
| `requireConsent` | `false` | Retém o analytics e o Firebase até que o leitor concorde. Consulte [Pedir consentimento]({{< ref "partials#pedir-consentimento" >}}). |
| `enableCodeCopy` | `false` | Se os botões de copiar para a área de transferência estão habilitados para blocos `<code>`. O parâmetro `highlight.noClasses` deve estar definido como `false` para que a cópia de código funcione corretamente. Leia mais sobre [outros arquivos de configuração](#outros-arquivos-de-configuração) abaixo. |
| `enableStructuredBreadcrumbs` | `false` | Se deve adicionar [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) para SEO. NÃO habilite se o caminho do seu conteúdo não corresponder à URL, ou seja, com [configurações de URL](https://gohugo.io/content-management/urls/) complexas. |
| `enableStyledScrollbar` | `true` | Se a barra de rolagem estilizada via tailwind-scrollbar está habilitada. Defina como `false` para usar a barra de rolagem padrão do navegador. |
| `replyByEmail` | `false` | Se o link de resposta por e-mail aparece depois do post. O parâmetro `params.author.email` em `config/_default/languages.en.toml` deve estar definido. |
| `forgejoDefaultServer` | `"https://codeberg.org"` | O parâmetro `server` padrão para o shortcode `forgejo`. |
| `giteaDefaultServer` | `"https://git.fsfe.org"` | O parâmetro `server` padrão para o shortcode `gitea`. |
| `mainSections` | _Não definido_ | As seções que devem ser exibidas na lista de artigos recentes. Se não for fornecido, a seção com o maior número de artigos é usada. |
| `showViews` | _Não definido_ | Se as visualizações de artigos e listas são exibidas. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `showLikes` | _Não definido_ | Se os likes de artigos e listas são exibidos. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `robots` | _Não definido_ | String que indica como os robôs devem tratar seu site. Se definida, será incluída no head da página. Consulte a [documentação do Google](https://developers.google.com/search/docs/advanced/robots/robots_meta_tag#directives) para valores válidos. |
| `seo.metaDescriptionOrder` | `["summary", "description", "site"]` | Controla a ordem de prioridade para a meta description do HTML. Valores válidos são `summary`, `description` e `site`. Use `["description", "summary", "site"]` se quiser que a `description` do front matter tenha prioridade sobre `summary`. |
| `seo.disableTitleSuffix` | `false` | Remove o sufixo com o título do site (` · Site Title`) do `<title>` e do `<meta name="title">` do HTML nas páginas que não são a inicial, deixando apenas o título da página. |
| `disableImageZoom` | `false` | Desabilita o recurso de zoom em todas as imagens do site. |
| `disableImageOptimization` | `false` | Desabilita o redimensionamento e a otimização de todas as imagens do site, exceto as que usam a sintaxe markdown (`![](image.jpg)`) |
| `disableImageOptimizationMD` | `false` | Desabilita o redimensionamento e a otimização apenas das imagens que usam a sintaxe markdown (`![](image.jpg)`). |
| `enableWebP` | `true` | Converte imagens JPEG, PNG, TIFF e BMP redimensionadas para WebP. Defina como `false` para manter o formato original. |
| `backgroundImageWidth` | `1200` | Largura (em pixels) para a qual as imagens de fundo são redimensionadas. |
| `disableTextInHeader` | `false` | Desabilita o texto no cabeçalho, útil para cabeçalhos baseados em logo. |
| `defaultBackgroundImage` | _Não definido_ | Imagem de fundo padrão tanto para o layout de página inicial `background` quanto para o estilo hero `background` |
| `backgroundCanvas` | `false` | Quando `true`, renderiza `defaultBackgroundImage` como um fundo fixo que ocupa toda a janela atrás de cada página. Páginas cujo hero desenha seu próprio fundo fixo (por exemplo, o estilo hero `background` com uma imagem de destaque) suprimem automaticamente esse fundo, e os heroes deixam de recorrer a `defaultBackgroundImage`, pois ela já está sendo exibida. |
| `defaultFeaturedImage` | _Não definido_ | Imagem de fundo padrão para todas as imagens `featured` dos artigos. Será substituída por uma imagem `featured` local. |
| `defaultSocialImage` | _Não definido_ | Imagem padrão para compartilhamento em redes sociais (Open Graph e Twitter). Será substituída por uma imagem `feature` local. |
| `hotlinkFeatureImage` | `false` | Vincula diretamente imagens externas nas imagens de destaque e nos cartões dos artigos. Essas imagens não serão processadas pelo Hugo. |
| `imagePosition` | _Não definido_ | Define a posição da imagem padrão usando o atributo `object-position`. Valores válidos são os especificados na [documentação MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position#try_it). |
| `imageFit` | `cover` | Como a imagem hero preenche o espaço. `cover` recorta a imagem para preenchê-lo, `contain` mostra a imagem inteira. |
| `thumbnailAspectRatio` | `"1.5"` | Proporção das miniaturas nos cartões, como número. Por exemplo, `"1.0"` para quadrados ou `"1.777"` para 16:9. |
| `imagePositionFeature` | `imagePosition` | Igual a `imagePosition`, para miniaturas em listas e cartões. |
| `imageFitFeature` | `cover` | Igual a `imageFit`, para miniaturas em listas e cartões. |
| `highlightCurrentMenuArea` | _Não definido_ | Marca as entradas do menu principal quando selecionadas |
| `smartTOC` | _Não definido_ | Ativa o índice inteligente: os itens visíveis na tela são destacados. |
| `smartTOCHideUnfocusedChildren` | _Não definido_ | Quando o índice inteligente está ativado, oculta os níveis mais profundos do índice que não estão em foco. |
| `fingerprintAlgorithm` | `"sha512"` | Algoritmo de hash para o fingerprint dos arquivos CSS/JS, que evita problemas de cache do navegador. Valores válidos são `sha512` (padrão), `sha384`, `sha256`. |
| `inlineCSS` | `false` | Escreve a folha de estilos em um elemento `<style>` no `<head>` em vez de vinculá-la, o que elimina uma requisição que bloqueia a renderização. Todas as páginas ficam maiores e o CSS deixa de ficar em cache entre elas. Uma Content Security Policy deve permitir estilos inline, e caminhos `url()` relativos em `custom.css` são resolvidos em relação à página. `appearance.js` continua bloqueante de propósito: adiá-lo faria piscar o esquema de cores errado. |
| `languageRedirect.enabled` | `false` | Habilita redirecionamentos de idioma no navegador para sites multilíngues. Desabilitado por padrão para compatibilidade com versões anteriores. |
| `languageRedirect.storageKey` | `"blowfish_preferred_language"` | A chave do `localStorage` usada para guardar a escolha manual feita no menu de idiomas. |
| `languageRedirect.fallbackLanguage` | Idioma de conteúdo padrão do Hugo | Idioma para o qual redirecionar quando nenhum idioma do navegador corresponde e esse idioma tem uma tradução da página atual. |
| `languageRedirect.browserRedirectHomeOnly` | `true` | Restringe os redirecionamentos pelo idioma do navegador à página inicial do idioma padrão, para não surpreender visitantes que abrem links diretos, incluindo links para a página inicial de outro idioma. |
| `languageRedirect.storedLanguageRedirect` | `true` | Permite que um idioma escolhido manualmente e guardado redirecione páginas traduzidas quando existe uma tradução correspondente. |

### Cabeçalho

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `header.layout` | `"basic"` | Define o cabeçalho de todo o site. Os valores suportados são `basic`, `fixed`, `fixed-fill`, `fixed-fill-blur`, `fixed-gradient` e `floating`. |
| `header.mobileMenuStyle` | `"fullscreen"` | Define a apresentação do menu em dispositivos móveis. Defina como `"dropdown"` para um menu compacto ancorado abaixo do cabeçalho. |

### Rodapé

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `footer.showMenu` | `true` | Mostra/oculta o menu do rodapé, que pode ser configurado na seção `[[footer]]` do arquivo `config/_default/menus.en.toml`. |
| `footer.showCopyright` | `true` | Se a string de copyright é mostrada no rodapé do site. Observe que a string pode ser personalizada com o parâmetro `copyright` na [configuração de idiomas](#idioma-e-i18n). |
| `footer.showThemeAttribution` | `true` | Se a atribuição "powered by" do tema é mostrada no rodapé do site. Se optar por desabilitar esta mensagem, considere atribuir o tema em outro lugar do seu site (por exemplo, na página sobre). |
| `footer.showAppearanceSwitcher` | `true` | Se o seletor de aparência é mostrado no rodapé do site. O armazenamento local do navegador é usado para guardar a preferência do visitante. |
| `footer.showScrollToTop` | `true` | Quando definido como `true`, a seta para voltar ao topo é exibida. |

### Página inicial

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `homepage.layout` | `"profile"` | O layout da página inicial. Valores válidos são `page`, `profile`, `hero`, `card`, `background`, `landing`, `editorial` ou `custom`. Quando definido como `custom`, você deve fornecer seu próprio layout criando um arquivo `/layouts/partials/home/custom.html`. Consulte a seção [Layout da página inicial]({{< ref "homepage-layout" >}}) para mais detalhes. |
| `homepage.layoutSwitcher` | `false` | Renderiza um seletor interativo para visualizar, na própria página, os layouts de página inicial incluídos no tema. Destinado a demonstrações e avaliação de design, pois renderiza todos os layouts. |
| `homepage.homepageImage` | _Não definido_ | Imagem a ser usada nos layouts `hero` e `card`. Pode ser uma imagem local do diretório assets ou a URL de uma imagem externa. Consulte a seção [Layout da página inicial]({{< ref "homepage-layout" >}}) para mais detalhes. |
| `homepage.showRecent` | `false` | Se a lista de artigos recentes é exibida na página inicial. |
| `homepage.showRecentItems` | 5 | Quantos artigos exibir se `showRecent` for `true`. Se a variável for 0 ou não estiver definida, o padrão é 5 artigos. |
| `homepage.showMoreLink` | `false` | Se deve exibir um link "mostrar mais" no final dos seus posts que leva o usuário a um local predefinido. |
| `homepage.showMoreLinkDest` | `/posts/` | O destino do botão "mostrar mais". |
| `homepage.cardView` | `false` | Exibe os artigos recentes como uma galeria de cartões. |
| `homepage.cardViewScreenWidth` | `false` | Aumenta a largura da galeria de cartões de artigos recentes para ocupar toda a largura disponível. |
| `homepage.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grade de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |
| `homepage.showRecentTitle` | `true` | Mostra o título acima dos artigos recentes. Quando desativado, os leitores de tela ainda o anunciam. |
| `homepage.layoutBackgroundBlur` | `false` | Faz a imagem de fundo do layout da página inicial desfocar com a rolagem |
| `homepage.disableHeroImageFilter` | `false` | Desabilita o filtro aplicado à imagem de fundo da página inicial. |

### Artigo

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `article.showDate` | `true` | Se as datas dos artigos são exibidas. |
| `article.showViews` | `false` | Se as visualizações dos artigos são exibidas. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `article.showLikes` | `false` | Se os likes dos artigos são exibidos. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `article.showDateOnlyInArticle` | `false` | Mostra a data dentro do artigo mesmo que não seja exibida nas listas/cartões de artigos. |
| `article.showDateUpdated` | `false` | Se as datas em que os artigos foram atualizados são exibidas. |
| `article.showAuthor` | `true` | Se a caixa do autor é exibida no rodapé do artigo. |
| `article.showAuthorBottom` | `false` | As caixas de autor são exibidas na parte inferior de cada página em vez do topo. |
| `article.showHero` | `false` | Se a imagem em miniatura será mostrada como imagem hero em cada página de artigo. |
| `article.heroStyle` | _Não definido_ | Estilo para exibir a imagem hero, opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `article.showHero = true`. |
| `article.layoutBackgroundBlur` | `true` | Faz a imagem de fundo no heroStyle background do artigo desfocar com a rolagem. Usado apenas quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `article.layoutBackgroundBlurStyle` | `fade` | Opções válidas são `fade` (a imagem hero desaparece conforme você rola a página) ou `classic` (um painel desfocado permanece fixo atrás de toda a página). Usado apenas quando `heroStyle` é `background` e `layoutBackgroundBlur` está habilitado. |
| `article.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Usado apenas quando `heroStyle` é `background`. |
| `article.contentWidth` | `prose` | Largura do texto do artigo. Opções válidas são: `prose` (largura confortável para leitura), `wide`, `full`. |
| `article.contentAlign` | `center` | Posição do texto do artigo em páginas sem índice. Opções válidas são: `center`, `start`. |
| `article.showBreadcrumbs` | `false` | Se as migalhas de pão são exibidas no cabeçalho do artigo. |
| `article.showDraftLabel` | `true` | Se o indicador de rascunho é mostrado ao lado dos artigos quando o site é gerado com `--buildDrafts`. |
| `article.showEdit` | `false` | Se o link para editar o conteúdo do artigo deve ser exibido. |
| `article.editURL` | _Não definido_ | Quando `article.showEdit` está ativo, a URL para o link de edição. |
| `article.editAppendPath` | `true` | Quando `article.showEdit` está ativo, se o caminho para o artigo atual deve ser anexado à URL definida em `article.editURL`. |
| `article.seriesOpened` | `false` | Se o módulo de série será exibido aberto por padrão ou não. |
| `article.showHeadingAnchors` | `true` | Se os links de âncora são exibidos ao lado dos cabeçalhos nos artigos. |
| `article.showPagination` | `true` | Se os links do artigo anterior/próximo são exibidos no rodapé do artigo. |
| `article.invertPagination` | `false` | Se a direção dos links do artigo anterior/próximo deve ser invertida. |
| `article.showReadingTime` | `true` | Se os tempos de leitura dos artigos são exibidos. |
| `article.showReadingProgress` | `false` | Quando definido como `true`, uma barra de progresso de leitura é exibida no topo dos artigos. |
| `article.showTableOfContents` | `false` | Se o índice é exibido nos artigos. |
| `article.showRelatedContent` | `false` | Exibe conteúdo relacionado para cada post. Pode exigir configuração adicional no seu `hugo.toml`. Se quiser habilitar este recurso, consulte o `hugo.toml` do tema e copie todas as entradas _related_ relevantes. Consulte também a [documentação do Hugo](https://gohugo.io/content-management/related/) sobre conteúdo relacionado. |
| `article.relatedContentLimit` | `3` | Limite de artigos relacionados a exibir se `showRelatedContent` estiver ativado. |
| `article.showTaxonomies` | `false` | Se todas as taxonomias relacionadas a este artigo são exibidas. |
| `article.showCategories` | `true` | Se as taxonomias `category` são exibidas. Requer que `showTaxonomies` seja `true`. |
| `article.showTags` | `true` | Se as taxonomias `tag` são exibidas. Requer que `showTaxonomies` seja `true`. |
| `article.showCategoriesInSecondaryColor` | `false` | Mostra as etiquetas da taxonomia `category` em uma cor secundária, para que o usuário possa distinguir melhor entre categorias e tags. Requer que `showTaxonomies` seja `true`. |
| `article.showAuthorsBadges` | `false` | Se as taxonomias de `authors` são exibidas no cabeçalho do artigo ou lista. Isso requer a configuração de `multiple authors` e a taxonomia `authors`. Consulte [esta página]({{< ref "multi-author" >}}) para mais detalhes sobre como configurar esse recurso. |
| `article.showWordCount` | `true` | Se a contagem de palavras dos artigos é exibida. |
| `article.showComments` | `false` | Se o [partial de comentários]({{< ref "partials#comentários" >}}) é incluído após o rodapé do artigo. |
| `article.sharingLinks` | _Não definido_ | Quais links de compartilhamento exibir no final de cada artigo. Quando não fornecido ou definido como `false`, nenhum link será exibido. Os valores disponíveis são: "bluesky", "email", "facebook", "line", "linkedin", "mastodon", "pinterest", "reddit", "telegram", "twitter" e "whatsapp" |
| `article.showZenMode` | `false` | Ativa o recurso de leitura em Modo Zen para os artigos. |
| `article.externalLinkForceNewTab` | `true` | Se os links externos no markdown devem abrir em uma nova aba. Quando abrem, incluem uma nota "(abre em uma nova aba)" visível apenas para leitores de tela. Esta configuração abrange os links no markdown; os links do próprio tema que abrem uma nova aba, como os cartões de repositório e o rodapé, incluem essa nota de qualquer forma. |

### Lista

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `list.showHero` | `false` | Se a imagem em miniatura será mostrada como imagem hero em cada página de lista. |
| `list.heroStyle` | _Não definido_ | Estilo para exibir a imagem hero, opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `list.showHero = true`. |
| `list.layoutBackgroundBlur` | `true` | Faz a imagem de fundo no heroStyle background da lista desfocar com a rolagem. Usado apenas quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `list.layoutBackgroundBlurStyle` | `fade` | Opções válidas são `fade` (a imagem hero desaparece conforme você rola a página) ou `classic` (um painel desfocado permanece fixo atrás de toda a página). Usado apenas quando `heroStyle` é `background` e `layoutBackgroundBlur` está habilitado. |
| `list.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Usado apenas quando `heroStyle` é `background`. |
| `list.showBreadcrumbs` | `false` | Se as migalhas de pão são exibidas no cabeçalho das páginas de lista. |
| `list.showTableOfContents` | `false` | Se o índice é exibido nas páginas de lista. |
| `list.showSummary` | `false` | Se os resumos dos artigos são exibidos nas páginas de lista. Se um resumo não for fornecido no [front matter]({{< ref "front-matter" >}}), um será gerado automaticamente usando o parâmetro `summaryLength` da [configuração do site](#configuração-do-site). |
| `list.showDescription` | `false` | Mostra a `description` do artigo em vez do resumo. Artigos sem descrição mostram o resumo quando `showSummary` está ativo. |
| `list.showViews` | `false` | Se as visualizações das listas são exibidas. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `list.showLikes` | `false` | Se os likes das listas são exibidos. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `list.showCards` | `false` | Se cada artigo é exibido como um cartão ou como texto simples em linha. |
| `list.orderByWeight` | `false` | Se os artigos são ordenados por [peso](https://gohugo.io/methods/page/weight/). |
| `list.groupByYear` | `true` | Se os artigos são agrupados por ano nas páginas de lista. |
| `list.cardView` | `false` | Exibe as listas como uma galeria de cartões. |
| `list.cardViewScreenWidth` | `false` | Aumenta a largura das galerias de cartões nas listas para ocupar toda a largura disponível. |
| `list.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grade de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |
| `list.includeSubsections` | `false` | Lista os artigos de todas as seções aninhadas, dos mais recentes aos mais antigos, em vez das próprias seções. |
| `list.constrainItemsWidth` | `false` | Limita a largura dos itens a `prose` para melhorar a legibilidade. Útil quando não há imagens de destaque disponíveis. |
| `list.featureImageHover` | `false` | Adiciona uma transição sutil de zoom quando o visitante passa o mouse sobre um cartão de post ou de conteúdo relacionado. Páginas individuais podem substituir isso com `featureImageHover` no front matter. |

### Sitemap

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `sitemap.excludedKinds` | `["taxonomy", "term"]` | Tipos de conteúdo que devem ser excluídos do arquivo `/sitemap.xml` gerado. Consulte a [documentação do Hugo](https://gohugo.io/methods/page/kind/) para os valores aceitos. |

### Taxonomia

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `taxonomy.showTermCount` | `true` | Se o número de artigos de cada termo é exibido na lista da taxonomia. |
| `taxonomy.showHero` | `false` | Se a imagem em miniatura será mostrada como imagem hero em cada página de taxonomia. |
| `taxonomy.heroStyle` | _Não definido_ | Estilo para exibir a imagem hero, opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `taxonomy.showHero = true`. |
| `taxonomy.layoutBackgroundBlur` | `true` | Faz a imagem de fundo no heroStyle background da taxonomia desfocar com a rolagem. Usado apenas quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `taxonomy.layoutBackgroundBlurStyle` | `fade` | Opções válidas são `fade` (a imagem hero desaparece conforme você rola a página) ou `classic` (um painel desfocado permanece fixo atrás de toda a página). Usado apenas quando `heroStyle` é `background` e `layoutBackgroundBlur` está habilitado. |
| `taxonomy.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Usado apenas quando `heroStyle` é `background`. |
| `taxonomy.showBreadcrumbs` | `false` | Se as migalhas de pão são exibidas no cabeçalho da taxonomia. |
| `taxonomy.showViews` | `false` | Se as visualizações dos artigos são exibidas. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `taxonomy.showLikes` | `false` | Se os likes dos artigos são exibidos. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `taxonomy.showTableOfContents` | `false` | Se o índice é exibido nas taxonomias. |
| `taxonomy.cardView` | `false` | Exibe as listas como uma galeria de cartões. |
| `taxonomy.showArticles` | `false` | Mostra cada termo com seus três artigos mais recentes. |
| `taxonomy.orderByCount` | `false` | Ordena os termos por número de artigos em vez de por nome. |

### Termo

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `term.showHero` | `false` | Se a imagem em miniatura será mostrada como imagem hero em cada página de termo. |
| `term.heroStyle` | _Não definido_ | Estilo para exibir a imagem hero, opções válidas são: `basic`, `big`, `background`, `thumbAndBackground`. Só tem efeito se `term.showHero = true`. |
| `term.layoutBackgroundBlur` | `true` | Faz a imagem de fundo no heroStyle background do termo desfocar com a rolagem. Usado apenas quando `heroStyle` é `background` ou `thumbAndBackground`. |
| `term.layoutBackgroundBlurStyle` | `fade` | Opções válidas são `fade` (a imagem hero desaparece conforme você rola a página) ou `classic` (um painel desfocado permanece fixo atrás de toda a página). Usado apenas quando `heroStyle` é `background` e `layoutBackgroundBlur` está habilitado. |
| `term.layoutBackgroundHeaderSpace` | `true` | Adiciona espaço entre o cabeçalho e o corpo. Usado apenas quando `heroStyle` é `background`. |
| `term.showBreadcrumbs` | `false` | Se as migalhas de pão são exibidas no cabeçalho do termo. |
| `term.showViews` | `false` | Se as visualizações dos artigos são exibidas. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `term.showLikes` | `false` | Se os likes dos artigos são exibidos. Isso requer que a integração com o Firebase esteja habilitada, veja abaixo. |
| `term.showTableOfContents` | `true` | Se o índice é exibido nos termos. |
| `term.groupByYear` | `false` | Se os artigos são agrupados por ano nas páginas de termo. |
| `term.cardView` | `false` | Exibe as listas como uma galeria de cartões. |
| `term.cardViewScreenWidth` | `false` | Aumenta a largura das galerias de cartões nas listas para ocupar toda a largura disponível. |
| `term.magazineView` | `false` | Mostra um artigo principal grande seguido de uma grade de cartões. Tem prioridade sobre `cardView` e não agrupa por ano. |

### Firebase

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `firebase.apiKey` | _Não definido_ | apiKey do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.authDomain` | _Não definido_ | authDomain do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.projectId` | _Não definido_ | projectId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.storageBucket` | _Não definido_ | storageBucket do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.messagingSenderId` | _Não definido_ | messagingSenderId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.appId` | _Não definido_ | appId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |
| `firebase.measurementId` | _Não definido_ | measurementId do Firebase, necessário para a integração com o Firebase. Consulte [esta página]({{< ref "firebase-views" >}}) para um guia sobre como integrar o Firebase ao Blowfish. |

### Fathom Analytics

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `fathomAnalytics.site` | _Não definido_ | O código do site gerado pelo Fathom Analytics. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `fathomAnalytics.domain` | _Não definido_ | Se usar um domínio personalizado com o Fathom Analytics, informe-o aqui para servir `script.js` a partir dele. |

### Umami Analytics

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `umamiAnalytics.websiteid` | _Não definido_ | O código do site gerado pelo Umami Analytics. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `umamiAnalytics.domain` | _Não definido_ | Se usar um domínio personalizado com o Umami Analytics, informe-o aqui para servir `script.js` a partir dele. |
| `umamiAnalytics.dataDomains` | _Não definido_ | Se quiser que o rastreador funcione apenas em domínios específicos, informe-os aqui. É uma lista de nomes de domínio separados por vírgula, como "yoursite.com,yoursite2.com". |
| `umamiAnalytics.scriptName` | script.js | O nome do `script.js` usado para evitar bloqueadores de anúncios, configurado pela variável de ambiente `TRACKER_SCRIPT_NAME` |
| `umamiAnalytics.enableTrackEvent` | true | Quando definido como `true`, o rastreamento de eventos é adicionado automaticamente. Se não quiser adicioná-lo, defina como `false`. |
| `umamiAnalytics.integrity` | _Não definido_ | Hash SRI opcional para o script de rastreamento do Umami. Quando configurado, o script usa `crossorigin="anonymous"`. O servidor do script deve oferecer suporte a CORS, e o hash deve ser atualizado sempre que o script mudar. |
| `umamiAnalytics.beforeSend` | _Não definido_ | Nome de uma função JavaScript global que o Umami chama antes de enviar os dados, para alterá-los ou descartá-los. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para ver um exemplo. |

### Seline Analytics

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `selineAnalytics.token` | _Não definido_ | O token gerado pelo Seline Analytics para o site. Consulte a [documentação de analytics]({{< ref "partials#analytics" >}}) para mais detalhes. |
| `selineAnalytics.enableTrackEvent` | true | Quando definido como `true`, o rastreamento de eventos é adicionado automaticamente. Se não quiser adicioná-lo, defina como `false`. |

### Buy Me a Coffee

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `buymeacoffee.identifier` | _Não definido_ | O identificador da conta buymeacoffee de destino. |
| `buymeacoffee.globalWidget` | _Não definido_ | Ativa o widget global do buymeacoffee. |
| `buymeacoffee.globalWidgetMessage` | _Não definido_ | Mensagem que será exibida na primeira vez que um novo usuário acessar o site. |
| `buymeacoffee.globalWidgetColor` | `#FFDD00` | Cor do widget em formato hexadecimal. |
| `buymeacoffee.globalWidgetPosition` | _Não definido_ | Posição do widget, ou seja, "left" ou "right" |

### Ko-fi

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `kofi.identifier` | _Não definido_ | O identificador da conta kofi de destino. |
| `kofi.globalWidget` | _Não definido_ | Ativa o widget global do kofi. |
| `kofi.globalWidgetText` | `"Support me"` | O texto exibido no botão flutuante do widget. |
| `kofi.globalWidgetBackgroundColor` | `#00B9FE` | Cor de fundo do widget em formato hexadecimal. |
| `kofi.globalWidgetTextColor` | `#FFFFFF` | Cor do texto do widget em formato hexadecimal. |

### Verificações

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `verification.google` | _Não definido_ | A string de verificação do site fornecida pelo Google a ser incluída nos metadados do site. |
| `verification.bing` | _Não definido_ | A string de verificação do site fornecida pelo Bing a ser incluída nos metadados do site. |
| `verification.pinterest` | _Não definido_ | A string de verificação do site fornecida pelo Pinterest a ser incluída nos metadados do site. |
| `verification.yandex` | _Não definido_ | A string de verificação do site fornecida pelo Yandex a ser incluída nos metadados do site. |
| `verification.fediverse` | _Não definido_ | O identificador do fediverso a ser incluído nos metadados do site. Inclua o domínio do servidor no nome de usuário, por exemplo, `@you@instanceaddress.tld`. |
<!-- prettier-ignore-end -->

### RSSNext

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `rssnext.feedId` | _Não definido_ | A string `feedId` do RSS fornecida pelo [RSSNext/Follow](https://follow.is/) a ser incluída no `rss.xml`, que ajuda a comprovar que o feed RSS é seu. |
| `rssnext.userId` | _Não definido_ | A string `userId` do RSS fornecida pelo [RSSNext/Follow](https://follow.is/) a ser incluída no `rss.xml`, que ajuda a comprovar que o feed RSS é seu. |

### Publicidade

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `advertisement.adsense` | _Não definido_ | Seu ID de editor do Google AdSense (por exemplo, `ca-pub-1234567890abcdef`). Defina este parâmetro para habilitar anúncios do AdSense no seu site. |

### Release

| Nome | Padrão | Descrição |
| --- | --- | --- |
| `release.lookup` | `true` | Se `version="latest"` no [shortcode `button`]({{< ref "shortcodes-layout#button" >}}) é resolvido durante o build pela API do GitHub ou do Forgejo/Gitea de `repo` (release mais recente e, depois, tag mais recente). Defina como `false` para builds offline. |
| `release.version` | _Não definido_ | Versão mostrada por `version="latest"` quando a consulta não retorna nada ou está desabilitada. |

## Outros arquivos de configuração

O tema também inclui um arquivo de configuração `markup.toml`. Este arquivo contém alguns parâmetros importantes que garantem que o Hugo esteja corretamente configurado para gerar sites construídos com o Blowfish.

Sempre certifique-se de que este arquivo esteja presente no diretório de configuração e que os valores necessários estejam definidos. Não fazer isso pode fazer com que certos recursos funcionem incorretamente e pode resultar em comportamento não intencional.
