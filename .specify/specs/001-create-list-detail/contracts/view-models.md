# Contract: View models & screen phases

**Feature**: `001-create-list-detail` | **Date**: 2026-12-12

Views em `features/shopping-lists/screens` e `components` ONLY consomem estes tipos + callbacks.

## CreateShoppingListScreen

### Phase union: `CreateListPhase`

| Phase | View behavior |
|-------|----------------|
| `idle` | Form empty state (initial) |
| `submitting` | Primary button disabled, no full-screen spinner |
| `form_error` | Show `formErrorMessage`, fields editable, retry via submit |
| `network_error` | Show offline panel + retry preserves field values |

### `CreateListFormViewModel`

| Field | Type |
|-------|------|
| `title` | string |
| `establishment` | string |
| `phase` | CreateListPhase |
| `formErrorMessage` | string \| null |
| `titleError` | string \| null |
| `establishmentError` | string \| null |
| `isSubmitDisabled` | boolean |

### Callbacks

| Callback | When |
|----------|------|
| `onChangeTitle(text: string)` | input change |
| `onChangeEstablishment(text: string)` | input change |
| `onSubmit()` | primary CTA |
| `onRetryAfterNetwork()` | error panel |

## ShoppingListDetailScreen

### Phase union: `DetailPhase`

| Phase | View behavior |
|-------|----------------|
| `loading` | `ListDetailSkeleton` (header + footer placeholders) |
| `ready` | Header + empty items + footer totals |
| `not_found` | `AsyncStatePanel` LIST_NOT_FOUND, back + retry |
| `invalid_id` | `AsyncStatePanel` invalid id, back |
| `network_error` | offline panel, retry reload |

### `ListDetailReadyViewModel`

| Field | Type | Notes |
|-------|------|-------|
| `title` | string | always shown |
| `establishmentLabel` | string \| null | null → hide establishment row |
| `estimatedTotalLabel` | string | formatted money, tabular |
| `cartTotalLabel` | string | formatted money, tabular |
| `itemCountLabel` | string | ex. `"0 itens"` |
| `showEmptyItems` | boolean | true when items array empty |

### Callbacks

| Callback | When |
|----------|------|
| `onBack()` | header back or error panel |
| `onRetry()` | error phases reload |

## Component props (stable)

```text
CreateListForm(props: CreateListFormViewModel & CreateListCallbacks)
ListDetailHeader(props: { title; establishmentLabel })
ListDetailFooter(props: { estimatedTotalLabel; cartTotalLabel; itemCountLabel })
ListDetailEmptyItems(props: { message: string })
AsyncStatePanel(props: { title; message; onBack; onRetry? })
```

## Mapping ownership

| Output | Owner |
|--------|-------|
| `CreateListFormViewModel` | `useCreateShoppingList` |
| `ListDetailReadyViewModel` | `mapShoppingListDetailToViewModel` (pure) |
| Phase transitions | hooks only |