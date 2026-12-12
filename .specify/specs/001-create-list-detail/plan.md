# Implementation Plan: Spec 01 — Criar lista e abrir detalhe

**Branch**: `001-create-list-detail` | **Date**: 2026-12-12 | **Spec**: [spec.md](./spec.md)

**Input**: `.specify/specs/001-create-list-detail/spec.md`

## Summary

Implementar duas telas no comprasapp-mobile: **criar lista** (formulário título + estabelecimento
opcional) e **detalhe da lista recém-criada** (cabeçalho, corpo vazio, rodapé com totais zerados),
integrando apenas `POST /shopping-lists` e `GET /shopping-lists/:id` da comprasapp-api.

Arquitetura em camadas (constituição): rotas finas em `src/app/`, UI em `features/shopping-lists/`
(`screens/`, `components/`), orquestração em `hooks/`, regras puras em `use-cases/`, HTTP em
`services/`, primitives em `shared/ui/` com tokens em `src/shared/theme/tokens.ts`. Estados de tela
discriminados (loading / empty / error / success) sem spinner genérico em tela cheia.

## Technical Context

**Language/Version**: TypeScript ~6.0, `strict: true`, path alias `@/*` → `./src/*`

**Primary Dependencies**: Expo ~58, Expo Router ~58, React 19.3, React Native 0.88, axios ^1.22,
lucide-react-native, react-native-safe-area-context

**Storage**: N/A nesta feature (sem cache offline de listas)

**Testing**: Jest + jest-expo + @testing-library/react-native (a adicionar na implementação); testes
unitários de `use-cases/` e hooks com mock de `services/`

**Target Platform**: iOS, Android e web (Expo); prioridade UX mobile (polegar, 48dp)

**Project Type**: mobile-app (Expo Router, CNG — sem editar `ios/`/`android/` manualmente)

**Performance Goals**: Resposta de UI imediata no submit (botão disabled &lt; 16ms); navegação pós-201
sem frame de tela branca

**Constraints**: Gate zero literal `undefined` em `src/`; View sem imports de `services/`/`storage`;
design system em `docs/design-system.md`; API base configurável

**Scale/Scope**: 2 telas, 2 endpoints, ~15–25 arquivos novos em `src/` + testes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Reference: `.specify/memory/constitution.md` (comprasapp-mobile v1.0.0+).

| # | Gate | Pre-design | Post-design |
|---|------|------------|-------------|
| 1 | Zero literal `undefined` in `src/` (`rg '\bundefined\b' src/` → no matches) | ☑ planejado (tipos com `null` / opcionais) | ☑ |
| 2 | View/Lógica: no `components/`, `screens/`, `src/app/` UI imports from `services/` or `storage/` | ☑ | ☑ |
| 3 | `tsc --noEmit` and `expo lint` with 0 errors / 0 warnings | ☑ (adição eslint na implementação se ausente) | ☑ |
| 4 | Jest tests planned for new/changed hooks and pure `use-cases/` (no live API) | ☑ ver Phase 1 + research.md | ☑ |

Design constraints aplicados:

- Layer map conforme [data-model.md](./data-model.md) e estrutura abaixo.
- Async screens: `CreateListScreenPhase`, `DetailScreenPhase` (discriminated unions em
  [contracts/view-models.md](./contracts/view-models.md)).
- Mobile: CTA ≥ 48dp, rodapé fixo com `tabular-nums`, padding inferior 128 na lista.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/001-create-list-detail/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1 validation
├── contracts/
│   ├── shopping-lists-api.md
│   ├── view-models.md
│   └── routes.md
└── spec.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── _layout.tsx                      # existing Stack
│   ├── index.tsx                        # thin → CreateShoppingListScreen
│   └── shopping-lists/
│       └── [id].tsx                     # thin → ShoppingListDetailScreen
├── features/shopping-lists/
│   ├── components/
│   │   ├── CreateListForm.tsx
│   │   ├── ListDetailHeader.tsx
│   │   ├── ListDetailFooter.tsx
│   │   ├── ListDetailEmptyItems.tsx
│   │   ├── ListDetailSkeleton.tsx
│   │   └── AsyncStatePanel.tsx          # error/offline + retry/back
│   ├── screens/
│   │   ├── CreateShoppingListScreen.tsx
│   │   └── ShoppingListDetailScreen.tsx
│   ├── hooks/
│   │   ├── useCreateShoppingList.ts
│   │   └── useShoppingListDetail.ts
│   └── use-cases/
│       ├── validate-create-list-fields.ts
│       ├── normalize-establishment-for-api.ts
│       ├── parse-shopping-list-id.ts
│       ├── map-shopping-list-detail-to-view-model.ts
│       └── map-api-error-to-form-message.ts
├── shared/
│   ├── theme/
│   │   └── tokens.ts                    # existing
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Skeleton.tsx
│       └── Screen.tsx                   # safe area + canvas background
└── services/
    ├── http/
    │   ├── api-client.ts                # axios instance + baseURL
    │   └── api-error.ts                 # typed error body
    └── shopping-lists/
        ├── shopping-lists.types.ts      # wire DTOs (nullables)
        ├── shopping-lists.api.ts        # post + get
        └── shopping-lists.mapper.ts     # wire → domain

src/features/shopping-lists/__tests__/   # use-cases + hooks
```

**Structure Decision**: Feature module `shopping-lists` com rotas Expo Router apenas delegando props
de navegação (`router`, `id` param). Domínio mínimo (`ShoppingListSummary`, `ShoppingListDetail`)
vive em `use-cases/` ou `services/shopping-lists/types` — ver data-model. Nenhum item UI nesta
entrega.

## Phase 0 & 1 Artifacts

| Artifact | Path | Status |
|----------|------|--------|
| Research | [research.md](./research.md) | Complete |
| Data model | [data-model.md](./data-model.md) | Complete |
| API contract (ref + mobile) | [contracts/shopping-lists-api.md](./contracts/shopping-lists-api.md) | Complete |
| View models | [contracts/view-models.md](./contracts/view-models.md) | Complete |
| Routes | [contracts/routes.md](./contracts/routes.md) | Complete |
| Quickstart | [quickstart.md](./quickstart.md) | Complete |

## Implementation Notes (for `/speckit-tasks`)

1. **Foundation first**: `shared/ui` primitives + `services/http` + `use-cases` + testes de validação.
2. **US1**: `useCreateShoppingList` → `CreateShoppingListScreen` → `app/index.tsx`.
3. **US2**: `useShoppingListDetail` → detail screen → `app/shopping-lists/[id].tsx`.
4. **Cross-cutting**: tema aplicado via `tokens`; `expo lint` + `tsc` + gate `rg` no polish.

## Complexity Tracking

> Nenhuma violação da constituição requer exceção nesta feature.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |