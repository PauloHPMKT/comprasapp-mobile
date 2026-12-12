# Data Model: 001-create-list-detail

**Date**: 2026-12-12  
**Spec**: [spec.md](./spec.md)  
**API reference**: comprasapp-api `contracts/shopping-lists.http.md`

## Domain types (app layer)

Tipos internos após mapper (services → domain). Campos ausentes usam `null`, não sentinelas
proibidas pela constituição.

### `ListStatus`

```text
'active' | 'completed'
```

Nesta feature só `active` em respostas de sucesso.

### `ShoppingListSummary`

Criação (`201`) e subset do detalhe.

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | 24 hex lowercase |
| `title` | string | 1–80, já validado |
| `establishment` | string \| null | null se ausente |
| `status` | ListStatus | `active` na criação |
| `createdAt` | string (ISO 8601) | |
| `updatedAt` | string (ISO 8601) | igual a `createdAt` na criação |

### `ShoppingListDetail`

Estende metadados com totais e itens (vazios nesta entrega).

| Field | Type | Notes |
|-------|------|-------|
| …summary fields… | | |
| `completedAt` | string \| null | sempre null pós-criação |
| `finalAmount` | string \| null | money display ou null |
| `items` | array | `[]` nesta entrega |
| `estimatedTotal` | string | ex. `"0.00"` |
| `cartTotal` | string | ex. `"0.00"` |
| `itemCount` | number | ≥ 0 |
| `pendingItemCount` | number | ≥ 0 |
| `cartItemCount` | number | ≥ 0 |

### `CreateShoppingListInput` (form → use-case)

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | raw; trim antes de validar |
| `establishment` | string | raw; pode ser `""` |

### `CreateShoppingListPayload` (wire POST body)

| Field | Type | Rules |
|-------|------|-------|
| `title` | string | trimmed, 1–80 |
| `establishment`? | omitted \| string | omitir quando normalizado `null`; senão 1–80 trim |

### `ApiErrorCode`

```text
'INVALID_DATA' | 'LIST_NOT_FOUND'
```

### `ApiError`

| Field | Type |
|-------|------|
| `code` | ApiErrorCode |
| `message` | string |
| `details` | Record<string, unknown> (ou objeto vazio) |

## View models (presentation)

Ver [contracts/view-models.md](./contracts/view-models.md). Produzidos por use-cases a partir de
domain + fase de UI.

## Validation rules (pure functions)

| Rule ID | Function | Behavior |
|---------|----------|----------|
| V1 | `validateCreateListFields` | title trim length 1–80; establishment if non-empty after trim 1–80 |
| V2 | `normalizeEstablishmentForApi` | whitespace-only → `null` |
| V3 | `parseShoppingListId` | match `^[0-9a-f]{24}$` or failure |
| V4 | `mapApiErrorToFormMessage` | `INVALID_DATA` → user message from API `message` |

## State transitions

### Create flow

```text
idle → (submit) → submitting
submitting → (201) → navigate away (success)
submitting → (400 INVALID_DATA) → form_error (idle fields preserved)
submitting → (network) → network_error → (retry) → submitting
```

### Detail flow

```text
loading → (200) → ready (items may be [])
loading → (404) → not_found
loading → (400) or invalid id param → invalid_id
loading → (network) → network_error → (retry) → loading
```

## Relationships

```text
CreateShoppingListInput --validate/normalize--> CreateShoppingListPayload
        --> POST --> ShoppingListSummary --navigate id--> GET --> ShoppingListDetail
                --> map --> DetailViewModel (ready)
```

Nenhuma persistência local nesta feature; detalhe sempre refetch no mount (sem stale cache).