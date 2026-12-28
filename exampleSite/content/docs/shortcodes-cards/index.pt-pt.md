---
title: "Shortcodes: Cartões de ligações e repositórios"
weight: 64
draft: false
description: "Cartões de pré-visualização para páginas web e repositórios."
featureimage: "images/v3/shortcodes-cards.jpg"
slug: "shortcodes-cards"
tags: ["shortcodes", "mermaid", "icon", "lead", "documentação"]
---

## Ansible Galaxy Card

`ansible` renderiza um cartão para uma entrada do [Ansible Galaxy](https://galaxy.ansible.com/), obtida no momento da compilação. Aceita um parâmetro `role` ou `collection`, ambos no formato `namespace.name`.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| ------------ | ------------------------------------------------------------------------------------ |
| `role`       | [String] role do Galaxy no formato `namespace.name`, por exemplo `geerlingguy.docker` |
| `collection` | [String] collection do Galaxy no formato `namespace.name`, por exemplo `community.general` |
<!-- prettier-ignore-end -->

Defina exatamente um entre `role` ou `collection` por chamada.

Todos os valores do cartão são obtidos no momento da compilação através do `resources.GetRemote` do Hugo. O Galaxy não permite pedidos cross-origin, pelo que o cartão não é atualizado no navegador — recompile o site para atualizar os valores.

**Exemplo 1: Role**

```md
{{</* ansible role="geerlingguy.docker" */>}}
```

{{< ansible role="geerlingguy.docker" >}}

**Exemplo 2: Collection**

```md
{{</* ansible collection="community.general" */>}}
```

{{< ansible collection="community.general" >}}

## Codeberg Card

`codeberg` permite-lhe vincular rapidamente um repositório Codeberg através da API do Codeberg, fornecendo atualizações em tempo real sobre estatísticas como estrelas e forks.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositório Codeberg no formato `utilizador/repo` |
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* codeberg repo="forgejo/forgejo" */>}}
```

{{< codeberg repo="forgejo/forgejo" >}}

## Forgejo Card

`forgejo` permite-lhe vincular rapidamente um repositório Forgejo através da API do Forgejo, fornecendo atualizações em tempo real sobre estatísticas como estrelas e forks.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositório Forgejo no formato `utilizador/repo`|
| `server`  | [String] URL do servidor como `https://codeberg.org`|
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* forgejo server="https://codeberg.org" repo="forgejo/forgejo" */>}}
```

{{< forgejo server="https://codeberg.org" repo="forgejo/forgejo" >}}

## Gitea Card

`gitea` permite-lhe vincular rapidamente um repositório Gitea através da API do Gitea, fornecendo atualizações em tempo real sobre estatísticas como estrelas e forks.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição                                           |
| --------- | ----------------------------------------------------- |
| `repo`    | [String] repositório Gitea no formato `utilizador/repo`  |
| `server`  | [String] URL do servidor como `https://git.fsfe.org`       |
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" */>}}
```

{{< gitea server="https://git.fsfe.org" repo="FSFE/fsfe-website" >}}

## GitHub Card

`github` permite-lhe vincular rapidamente um repositório GitHub, enquanto apresenta e atualiza em tempo real as estatísticas sobre ele, como o número de estrelas e forks.

<!-- prettier-ignore-start -->
| Parâmetro       | Descrição                                                   |
|-----------------|---------------------------------------------------------------|
| `repo`          | [String] repositório GitHub no formato `utilizador/repo`         |
| `showThumbnail` | **Opcional** [boolean] apresenta uma miniatura para o repositório. Predefinição: `true` |
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* github repo="nunocoracao/blowfish" showThumbnail=true */>}}
```

{{< github repo="nunocoracao/blowfish" showThumbnail=true >}}

## GitLab Card

`gitlab` permite-lhe vincular rapidamente um Projeto GitLab (jargão do GitLab para repositório).
Apresenta estatísticas em tempo real sobre ele, como o número de estrelas e forks.
Ao contrário do `github`, não consegue apresentar a linguagem de programação principal de um projeto.
Por fim, pode ser fornecido um URL de instância GitLab personalizado, desde que o endpoint `api/v4/projects/` esteja disponível, tornando este shortcode compatível com a maioria dos deployments auto-alojados / empresariais.

<!-- prettier-ignore-start -->
| Parâmetro   | Descrição                                                             |
| ----------- | ----------------------------------------------------------------------- |
| `projectID` | [String] ID numérico do projeto GitLab                                       |
| `baseURL`   | [String] URL opcional da instância GitLab, predefinição é `https://gitlab.com/` |
<!-- prettier-ignore-end -->

**Exemplo 1:**

```md
{{</* gitlab projectID="278964" */>}}
```

{{< gitlab projectID="278964" >}}

## Hugging Face Card

`huggingface` permite-lhe vincular rapidamente um modelo ou dataset do Hugging Face, apresentando informações em tempo real como o número de likes e downloads, juntamente com tipo e descrição.

| Parâmetro  | Descrição                                                    |
|------------|----------------------------------------------------------------|
| `model`    | [String] Modelo do Hugging Face no formato `utilizador/modelo` |
| `dataset`  | [String] Dataset do Hugging Face no formato `utilizador/dataset` |

**Nota:** Utilize o parâmetro `model` ou `dataset`, não ambos.

**Exemplo 1 (Modelo):**

```md
{{</* huggingface model="google-bert/bert-base-uncased" */>}}
```

{{< huggingface model="google-bert/bert-base-uncased" >}}

**Exemplo 2 (Dataset):**

```md
{{</* huggingface dataset="stanfordnlp/imdb" */>}}
```

{{< huggingface dataset="stanfordnlp/imdb" >}}

## Link Card

`linkCard` mostra uma página de outro site como cartão de pré-visualização. O título, a descrição e a imagem vêm das etiquetas Open Graph da página quando o seu site é gerado, pelo que os leitores não carregam nada dela.

<!-- prettier-ignore-start -->
| Parâmetro | Descrição |
| --- | --- |
| `url` | **Obrigatório.** Endereço da página |
| `title` | Substitui o título da página |
| `description` | Substitui a descrição |
| `image` | Substitui a imagem por um ficheiro do page bundle, um ficheiro em `assets/` ou um URL. Use `"false"` para não mostrar imagem |
<!-- prettier-ignore-end -->

Se a página não estiver acessível, a geração mostra um aviso e o cartão apresenta o que escreveu ou, na sua falta, o endereço.

**Exemplo:**

```md
{{</* linkCard url="https://gohugo.io/" */>}}
```

{{< linkCard url="https://gohugo.io/" >}}
