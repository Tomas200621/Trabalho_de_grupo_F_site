---
slug: publicar-o-site
title: Como publicámos o site no GitHub Pages
authors: [ricardo]
tags: [projeto, git]
---

O site vive num repositório próprio e é publicado automaticamente sempre que há um *merge* para o ramo `master`.

{/* truncate */}

## O caminho até ao primeiro site

1. Criámos o repositório do site e ligámos o GitHub Pages.
2. Configurámos dois workflows: um que publica o site e outro que testa a compilação em cada *Pull Request*.
3. Escrevemos a documentação em Markdown, página a página.

## O que aprendemos

- Um *merge* de um ramo antigo pode apagar trabalho que já estava feito. Convém confirmar sempre os ficheiros alterados no *Pull Request*.
- O workflow de teste apanha erros antes de o site ser publicado.
