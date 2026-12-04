---
title: "Escreva para o blogue do Blowfish"
aliases: ["/guides/template/"]
description: "Como contribuir com um artigo para o blogue do Blowfish, com uma pasta inicial que pode copiar."
date: 2026-12-04
showDate: false
build:
  list: never
---

O blogue do Blowfish está aberto a artigos da comunidade: tutoriais, casos de estudo, dicas e histórias sobre o que criou com o tema. Esta página é ao mesmo tempo o guia e o modelo. Copie a pasta, substitua o conteúdo e abra um pull request.

## O que faz um bom artigo

- Ensina algo prático sobre o Blowfish ou o Hugo.
- É um trabalho seu e quer publicá-lo aqui.
- Está escrito em inglês. As traduções para os outros idiomas do site são bem-vindas, mas opcionais.

## Prepare o seu artigo

1. Faça um fork do repositório e clone-o:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copie a pasta `exampleSite/content/blog/template` e dê à cópia o nome `YYYYMM-titulo-curto`, em minúsculas, com hífenes e sem espaços.
3. Mantenha o `index.md` e apague os ficheiros dos outros idiomas, a menos que pretenda traduzi-los.

## Preencha o front matter

Substitua o front matter do `index.md` pelo seu:

```yaml
---
title: "O título do seu artigo"
description: "Uma frase sobre o que o leitor vai aprender"
date: 2026-12-04
tags: ["tutorial", "hugo"]
---
```

Esta página está oculta na lista do blogue devido à definição `build`. Não copie esse bloco, ou o seu artigo não irá aparecer.

Já publicou o artigo no seu próprio site? Adicione `externalUrl` com o endereço e o blogue irá apontar diretamente para ele.

## Adicione imagens

Substitua `featured.jpg` pela sua imagem de capa. É usada como miniatura na lista do blogue e no topo do artigo.

Coloque as restantes imagens na pasta `img` e referencie-as assim:

```markdown
![Exemplo](img/example.jpg "Legenda da imagem")
```

![Exemplo](img/example.jpg "Legenda da imagem")

## Pré-visualize

Execute o site de exemplo e verifique o seu artigo em `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Abra um pull request

Abra um pull request por artigo. Obrigado por contribuir para o Blowfish.
