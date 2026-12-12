# Quickstart: Validar Spec 01 (create-list-detail)

**Date**: 2026-12-12  
**Prerequisites**: comprasapp-api rodando; plano implementado (`/speckit-implement`)

## 1. Prerequisites

1. API local em `http://localhost:3000` (ou URL em `app.json` → `expo.extra.apiUrl`).
2. Mobile: `npm install` na raiz do projeto.
3. Configurar API no app (após implementação):

```json
{
  "expo": {
    "extra": {
      "apiUrl": "http://localhost:3000"
    }
  }
}
```

Android emulador: use `http://10.0.2.2:3000` se `localhost` falhar.

## 2. Constitution gates (antes de merge)

```bash
# Gate 1
! rg -n '\bundefined\b' src/

# Gate 3
npx tsc --noEmit
npx expo lint

# Gate 4 (após jest configurado)
npm test
```

Gate 2: revisão manual ou script — nenhum import de `services/` ou `storage/` em
`src/features/**/components`, `screens`, ou corpo de `src/app/**` além de delegação.

## 3. API smoke (sem app)

Com API no ar:

```bash
curl -s -X POST http://localhost:3000/shopping-lists \
  -H 'Content-Type: application/json' \
  -d '{"title":"Teste Spec 01","establishment":"Loja A"}'
```

Anote `id` (24 hex). Depois:

```bash
curl -s "http://localhost:3000/shopping-lists/<id>"
```

Espere `items: []`, totais `"0.00"`, contagens `0`.

Erros esperados:

```bash
# INVALID_DATA
curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:3000/shopping-lists \
  -H 'Content-Type: application/json' -d '{"title":""}'

# LIST_NOT_FOUND (substitua por 24 hex válido inexistente)
curl -s -o /dev/null -w "%{http_code}" \
  "http://localhost:3000/shopping-lists/aaaaaaaaaaaaaaaaaaaaaaaa"
```

## 4. App manual scenarios

| ID | Steps | Expected |
|----|-------|----------|
| M1 | Abrir app (`/`) | Formulário vazio (empty) |
| M2 | Título "Feira", criar | Navega para detalhe; título no header; rodapé R$ 0,00 / 0 itens |
| M3 | Voltar se possível, criar só título | `establishment` oculto no detalhe |
| M4 | Título só espaços, criar | Erro no formulário; sem navegação |
| M5 | API desligada, criar | network_error + retry; campos preservados |
| M6 | Abrir `/shopping-lists/not-an-id` | invalid_id ou erro; sem dados falsos |
| M7 | Abrir id 24 hex inexistente | not_found + retry/back |

## 5. Automated tests (implementação)

Rodar suíte focada:

```bash
npm test -- --testPathPattern=shopping-lists
```

Deve cobrir:

- `validate-create-list-fields` (bordas 0, 81 chars, spaces)
- `normalize-establishment-for-api`
- `parse-shopping-list-id`
- `map-shopping-list-detail-to-view-model` (zeros + null establishment)
- hooks com API mockada (201 → replace route param; 404 phase)

## 6. References

- [spec.md](../spec.md)
- [data-model.md](../data-model.md)
- [contracts/shopping-lists-api.md](./shopping-lists-api.md)
- [contracts/view-models.md](./view-models.md)
- [contracts/routes.md](./routes.md)
- `docs/design-system.md`