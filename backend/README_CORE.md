# Módulo Core – Motor Preditivo (IMRE)

## Entidades

- **Municipio** – id, nome, uf, codigo_ibge
- **Ocorrencia** – municipio_id, tipo, descricao, data, severidade
- **Acidente** – municipio_id, tipo, descricao, data, vitimas
- **Obra** – municipio_id, tipo, descricao, data_inicio, data_fim, status
- **Denuncia** – municipio_id, tipo, descricao, data, status

## Fórmula IMRE

```
IMRE = (acidentes × 0.5 + obras × 0.3 + ocorrencias × 0.2) × fatorSazonal
```

- **peso1 (acidentes):** 0.5
- **peso2 (obras):** 0.3
- **peso3 (ocorrências):** 0.2
- **fatorSazonal:** 1.0 (inverno) | 1.05 (transição) | 1.15 (verão)

## Classificação

| IMRE | Classificação |
|------|---------------|
| < 2.0 | BAIXO |
| 2.0 – 5.0 | MÉDIO |
| ≥ 5.0 | CRÍTICO |

## Endpoints

### GET /api/municipios/:id/imre

**Auth:** Bearer token (JWT)

**Resposta:**
```json
{
  "municipio": { "id": 1, "nome": "Recife" },
  "indice": 2.1,
  "classificacao": "MÉDIO",
  "componentes": { "acidentes": 2, "obras": 2, "ocorrencias": 2 },
  "fatorSazonal": 1.05,
  "ranking": {
    "posicao": 1,
    "total": 4,
    "comparativo": [
      { "nome": "Recife", "imre": 2.1, "posicao": 1 },
      ...
    ]
  }
}
```

### GET /api/municipios

Lista todos os municípios.
