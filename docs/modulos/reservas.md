---
sidebar_position: 3
title: Reservas
---

# Reservas

Ficheiro: `reservas.py` · Dados: `lista_reservas.json`

| Opção | O que faz |
|---|---|
| Inserir | Regista uma reserva e calcula a duração da estadia em dias |
| Ver | Lista as reservas ordenadas por data, nome ou quarto |
| Editar | Altera os campos escolhidos e recalcula a duração |
| Remover | Elimina a reserva depois de pedir confirmação |

As datas usam o formato `dd/mm/aaaa`. A duração é a diferença entre o check-out e o check-in.

```python
dia_diferenca = (dia_check_out - dia_check_in).days
```
