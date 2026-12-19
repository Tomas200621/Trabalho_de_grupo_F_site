---
sidebar_position: 1
title: Quartos
---

# Quartos

Ficheiro: `quartos.py`

| Opção | O que faz |
|---|---|
| Visualizar | Lista o ID, tipo, cama e estado de cada quarto |
| Adicionar | Cria um quarto novo, sempre com estado *Disponível* |
| Editar estado | Muda entre *Disponível*, *Ocupado* e *Manutenção* |
| Histórico | Mostra os hóspedes que já ocuparam o quarto |
| Remover | Apaga o quarto pelo ID |

Quando um quarto passa a *Ocupado*, a aplicação pede o nome do hóspede e regista-o no histórico.

:::caution
Neste momento os quartos vivem apenas em memória: ao fechar o programa, as alterações perdem-se. Guardá-los em JSON está previsto no [roteiro](./../roteiro.md).
:::
