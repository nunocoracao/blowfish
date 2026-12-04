---
title: "Escreva para o blog do Blowfish"
aliases: ["/guides/template/"]
description: "Como contribuir com um artigo para o blog do Blowfish, com uma pasta inicial que você pode copiar."
date: 2026-12-04
showDate: false
build:
  list: never
---

O blog do Blowfish está aberto a artigos da comunidade: tutoriais, estudos de caso, dicas e histórias sobre o que você criou com o tema. Esta página é ao mesmo tempo o guia e o modelo. Copie a pasta, substitua o conteúdo e abra um pull request.

## O que faz um bom artigo

- Ensina algo prático sobre o Blowfish ou o Hugo.
- É um trabalho seu e você quer publicá-lo aqui.
- Está escrito em inglês. Traduções para os outros idiomas do site são bem-vindas, mas opcionais.

## Prepare o seu artigo

1. Faça um fork do repositório e clone-o:

   ```bash
   git clone https://github.com/<your-username>/blowfish.git
   ```

2. Copie a pasta `exampleSite/content/blog/template` e nomeie a cópia como `YYYYMM-titulo-curto`, em minúsculas, com hifens e sem espaços.
3. Mantenha o `index.md` e apague os arquivos dos outros idiomas, a menos que pretenda traduzi-los.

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

Esta página fica oculta na lista do blog por causa da configuração `build`. Não copie esse bloco, ou o seu artigo não vai aparecer.

Já publicou o artigo no seu próprio site? Adicione `externalUrl` com o endereço e o blog vai apontar diretamente para ele.

## Adicione imagens

Substitua `featured.jpg` pela sua imagem de capa. Ela é usada como miniatura na lista do blog e no topo do artigo.

Coloque as demais imagens na pasta `img` e referencie-as assim:

```markdown
![Exemplo](img/example.jpg "Legenda da imagem")
```

![Exemplo](img/example.jpg "Legenda da imagem")

## Pré-visualize

Execute o site de exemplo e confira o seu artigo em `http://localhost:1313/blog/`:

```bash
npm install
npm run example
```

## Abra um pull request

Abra um pull request por artigo. Obrigado por contribuir com o Blowfish.
