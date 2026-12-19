---
sidebar_position: 4
title: Estruturas de dados
---

# Estruturas de dados

Todos os módulos trabalham com listas em memória e, exceto os quartos, gravam-nas em JSON.

## Quartos

Lista de dicionários:

```python
{
    "id": 101,
    "tipo": "Standard",
    "cama": "Casal",
    "estado": "Disponível",   # Disponível | Ocupado | Manutenção
    "historico": ["Ana Silva"],
}
```

## Clientes

Lista de listas: `[nome, id_civil, email, telemóvel]`

```json
["Coiso", "129387346", "a@e.i", "987654321"]
```

## Reservas

Lista de listas: `[nome, check_in, check_out, duração, hora_chegada, tipo_quarto, quarto, preço, pedidos]`

```json
["Gajo", "23/01/2029", "30/01/2029", 7, "17:19", "Suite", "123", 879.0, "extra stuff"]
```

## Funcionários

Lista de listas: `[nome, idade, telemóvel, função, salário, horário]`

```json
["Trabalhador", 19, "192837465", "Rececionista", 500.0, "Manhã"]
```
