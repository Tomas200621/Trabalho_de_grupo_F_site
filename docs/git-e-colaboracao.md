---
sidebar_position: 5
title: Git e colaboração
---

# Git e colaboração

O trabalho do grupo está repartido por dois repositórios no GitHub, ambos desenvolvidos com Git Bash e Visual Studio Code.

| Repositório | Conteúdo | Ramo principal |
|---|---|---|
| [Trabalho-de-grupo-F](https://github.com/Gameboy147/Trabalho-de-grupo-F) | Código Python da aplicação (TP2) | `main` |
| [Trabalho_de_grupo_F_site](https://github.com/Tomas200621/Trabalho_de_grupo_F_site) | Este site em Docusaurus (TP3) | `master` |

## Publicação automática do site

O repositório do site tem dois fluxos de trabalho do GitHub Actions:

- **Deploy to GitHub Pages:** compila e publica o site sempre que há um *push* para `master`.
- **Test deployment:** compila o site em cada *Pull Request* para `master`, para detetar erros antes do *merge*.

## Como se faz uma alteração

```bash
git checkout -b nome-da-alteracao

# ... alterações ...

git add .
git commit -m "Descreve o que mudou"
git push -u origin nome-da-alteracao
```

Depois do `push`, abre-se um *Pull Request* para o ramo principal, que é revisto por outro elemento do grupo antes do *merge*.

:::note
Tarefas e problemas são acompanhados em *Issues*. Cada elemento do grupo faz os seus próprios commits.
:::
