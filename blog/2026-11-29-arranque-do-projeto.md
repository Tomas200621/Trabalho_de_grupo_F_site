---
slug: arranque-do-projeto
title: Do backlog à aplicação em consola
authors: [gabriel, tomas, ricardo]
tags: [projeto, python]
---

O projeto nasceu com uma pergunta simples: como seria um programa que um pequeno hotel pudesse usar sem instalar nada além do Python?

A resposta foi uma aplicação de consola dividida em quatro módulos, cada um com as suas operações de criar, ler, atualizar e eliminar.

{/* truncate */}

## O que decidimos

- **Um módulo por área.** `quartos.py`, `clientes.py`, `reservas.py` e `Funcionarios.py`, ligados por um `main.py` com o menu principal.
- **Dados em JSON.** Clientes, reservas e funcionários ficam guardados em ficheiros de texto, fáceis de abrir e de versionar.
- **Sem bibliotecas externas.** Só a biblioteca padrão do Python, como pede o enunciado.

## O que aprendemos

Trabalhar em equipa com Git obrigou-nos a dividir o código e o site em dois repositórios e a combinar como se integram as alterações. Os detalhes estão na página [Git e colaboração](/docs/git-e-colaboracao).
