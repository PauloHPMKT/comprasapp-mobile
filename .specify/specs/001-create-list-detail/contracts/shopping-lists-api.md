# Contract: Shopping lists (mobile client)

**Feature**: `001-create-list-detail` | **Date**: 2026-12-12

Fonte de verdade HTTP: comprasapp-api
`specs/003-create-shopping-list/contracts/shopping-lists.http.md`.

Este documento descreve como o **mobile** consome o contrato (tipos wire + comportamento).

## Base URL

Config: `Constants.expoConfig?.extra?.apiUrl` (string, sem barra final).

Paths abaixo são relativos à base.

## POST /shopping-lists

**Request** `application/json`:

```json
{
  "title": "Feira",
  "establishment": "Mercado Central"
}
```

`establishment` opcional; omitir ou normalizar ausência antes do envio.

**Response 201**:

```json
{
  "id": "0123456789abcdef01234567",
  "title": "Feira",
  "establishment": "Mercado Central",
  "status": "active",
  "createdAt": "2026-12-11T21:00:00.000Z",
  "updatedAt": "2026-12-11T21:00:00.000Z"
}
```

**Response 400** — body `ApiError` com `code: "INVALID_DATA"`.

**Client**: `shoppingListsApi.create(payload)` → `ShoppingListSummary` ou lança `ApiError`.

## GET /shopping-lists/:id

**Path**: `id` = 24 hex lowercase.

**Response 200**:

```json
{
  "id": "0123456789abcdef01234567",
  "title": "Feira",
  "establishment": null,
  "status": "active",
  "createdAt": "2026-12-11T21:00:00.000Z",
  "updatedAt": "2026-12-11T21:00:00.000Z",
  "completedAt": null,
  "finalAmount": null,
  "items": [],
  "estimatedTotal": "0.00",
  "cartTotal": "0.00",
  "itemCount": 0,
  "pendingItemCount": 0,
  "cartItemCount": 0
}
```

**Response 400** — `INVALID_DATA` (id malformado).  
**Response 404** — `LIST_NOT_FOUND`.

**Client**: `shoppingListsApi.getById(id)` → `ShoppingListDetail` ou lança `ApiError`.

## Error body (shared)

```json
{
  "code": "INVALID_DATA",
  "message": "human-readable",
  "details": {}
}
```

## Mobile mapping responsibilities

| Layer | Responsibility |
|-------|----------------|
| `shopping-lists.types.ts` | Wire interfaces espelhando JSON (`null` explícito nos campos nullable) |
| `shopping-lists.mapper.ts` | Wire → domain; validar presença de campos obrigatórios |
| `shopping-lists.api.ts` | Chamadas axios; nunca importado por View |
| `use-cases/*` | Validação de formulário, parse de id, mensagens de erro |
| `hooks/*` | Orquestração + fases de UI |

## Spec coverage matrix

| Spec scenario | HTTP |
|---------------|------|
| US1.1–2 create + navigate | POST 201 |
| US1.3 invalid form | POST 400 ou bloqueio local |
| US1.4 network | sem resposta |
| US2.1 detail empty success | GET 200 |
| US2.2 not found | GET 404 |
| US2.3 bad id | GET 400 ou validação local |