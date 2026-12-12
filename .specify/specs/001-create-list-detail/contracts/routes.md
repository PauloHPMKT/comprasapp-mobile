# Contract: Expo Router routes

**Feature**: `001-create-list-detail` | **Date**: 2026-12-12

`typedRoutes: true` em `app.json` — usar `href` tipado do Expo Router na implementação.

## Routes

| Route file | URL | Screen | Role |
|------------|-----|--------|------|
| `src/app/index.tsx` | `/` | `CreateShoppingListScreen` | Tela 01 — criar lista (entrada MVP) |
| `src/app/shopping-lists/[id].tsx` | `/shopping-lists/:id` | `ShoppingListDetailScreen` | Tela 02 — detalhe |

## Navigation events

| Event | Action |
|-------|--------|
| POST 201 success | `router.replace({ pathname: '/shopping-lists/[id]', params: { id } })` |
| Detail back (error or header) | `router.back()` ou `router.replace('/')` se pilha vazia — preferir `back` |
| Invalid deep link id | Stay on detail route; phase `invalid_id` (no fake data) |

## Route param validation

`id` from `useLocalSearchParams<{ id: string }>()` — sempre passar por
`parseShoppingListId` no hook antes de GET.

## Thin route files

`app/**/*.tsx` MUST:

- Import only screen + layout wrappers
- Pass `id` param into screen
- Contain no axios, no validation logic