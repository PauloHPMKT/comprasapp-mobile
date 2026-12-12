---
description: "Task list — Spec 01 create-list-detail"
---

# Tasks: Spec 01 — Criar lista e abrir detalhe

**Input**: `.specify/specs/001-create-list-detail/` (spec.md, plan.md, data-model.md, contracts/, research.md, quickstart.md)

**Prerequisites**: plan.md, spec.md

**Tests**: Obrigatórios (constituição Gate 4 + FR-C04) — use-cases e hooks com API mockada.

**Organization**: Fases por user story (US1 criar, US2 detalhe).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: paralelo (arquivos diferentes, sem dependência de tarefas incompletas da mesma onda)
- **[USn]**: user story da spec.md

## Path Conventions

- Raiz do app: `src/` com alias `@/`
- Feature: `src/features/shopping-lists/`
- Rotas: `src/app/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ferramentas de qualidade e configuração de API para desenvolvimento.

- [ ] T001 Add `expo.extra.apiUrl` (dev default documented) in `app.json`
- [ ] T002 [P] Install and configure Jest (`jest-expo`, `@testing-library/react-native`) with `jest.config.js` and `npm test` script in `package.json`
- [ ] T003 [P] Add ESLint config required by `npx expo lint` (e.g. `eslint.config.js` or project default) at repository root

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Design system mínimo, HTTP, serviço de listas e use-cases puros — **bloqueia US1 e US2**.

**Checkpoint**: Foundation ready — user story work can begin.

- [ ] T004 [P] Implement `Screen` wrapper (SafeArea + `colors.background.canvas`) in `src/shared/ui/Screen.tsx`
- [ ] T005 [P] Implement `Button` primary/disabled (≥48dp, tokens) in `src/shared/ui/Button.tsx`
- [ ] T006 [P] Implement `Input` (label, error text, focus border) in `src/shared/ui/Input.tsx`
- [ ] T007 [P] Implement `Skeleton` blocks using `colors.skeleton` in `src/shared/ui/Skeleton.tsx`
- [ ] T008 [P] Define `ApiError` and type guards in `src/services/http/api-error.ts`
- [ ] T009 Implement axios `apiClient` reading `expo-constants` base URL in `src/services/http/api-client.ts`
- [ ] T010 [P] Define wire/domain types (`ShoppingListSummary`, `ShoppingListDetail`, payloads) in `src/services/shopping-lists/shopping-lists.types.ts`
- [ ] T011 [P] Implement wire→domain mappers in `src/services/shopping-lists/shopping-lists.mapper.ts`
- [ ] T012 Implement `create` and `getById` in `src/services/shopping-lists/shopping-lists.api.ts`
- [ ] T013 [P] Implement `validateCreateListFields` in `src/features/shopping-lists/use-cases/validate-create-list-fields.ts`
- [ ] T014 [P] Implement `normalizeEstablishmentForApi` in `src/features/shopping-lists/use-cases/normalize-establishment-for-api.ts`
- [ ] T015 [P] Implement `parseShoppingListId` in `src/features/shopping-lists/use-cases/parse-shopping-list-id.ts`
- [ ] T016 [P] Implement `mapApiErrorToFormMessage` in `src/features/shopping-lists/use-cases/map-api-error-to-form-message.ts`
- [ ] T017 [P] Implement `mapShoppingListDetailToViewModel` in `src/features/shopping-lists/use-cases/map-shopping-list-detail-to-view-model.ts`
- [ ] T018 [P] Implement shared `AsyncStatePanel` (back + retry, tokens) in `src/features/shopping-lists/components/AsyncStatePanel.tsx`
- [ ] T019 [P] Unit tests for `validate-create-list-fields` in `src/features/shopping-lists/__tests__/validate-create-list-fields.test.ts`
- [ ] T020 [P] Unit tests for `normalize-establishment-for-api` in `src/features/shopping-lists/__tests__/normalize-establishment-for-api.test.ts`
- [ ] T021 [P] Unit tests for `parse-shopping-list-id` in `src/features/shopping-lists/__tests__/parse-shopping-list-id.test.ts`
- [ ] T022 [P] Unit tests for `map-api-error-to-form-message` in `src/features/shopping-lists/__tests__/map-api-error-to-form-message.test.ts`
- [ ] T023 [P] Unit tests for `map-shopping-list-detail-to-view-model` (zeros, null establishment) in `src/features/shopping-lists/__tests__/map-shopping-list-detail-to-view-model.test.ts`

---

## Phase 3: User Story 1 — Criar lista (Priority: P1) MVP

**Goal**: Formulário título + estabelecimento opcional; POST com sucesso navega ao detalhe; erros no formulário ou offline com retry.

**Independent Test**: M2/M4/M5 em `quickstart.md` — criar lista válida chega ao detalhe; inválido não navega; offline preserva campos.

### Tests for User Story 1

> Escrever testes antes ou junto do hook; mock `shopping-lists.api.ts`.

- [ ] T024 [P] [US1] Hook tests (201 → replace route, 400 form_error, network_error retry) in `src/features/shopping-lists/__tests__/use-create-shopping-list.test.ts`

### Implementation for User Story 1

- [ ] T025 [US1] Implement `useCreateShoppingList` (phases, validation, API call, navigation) in `src/features/shopping-lists/hooks/useCreateShoppingList.ts`
- [ ] T026 [P] [US1] Implement `CreateListForm` view-only props per `contracts/view-models.md` in `src/features/shopping-lists/components/CreateListForm.tsx`
- [ ] T027 [US1] Compose `CreateShoppingListScreen` (empty/loading/error/success via phases) in `src/features/shopping-lists/screens/CreateShoppingListScreen.tsx`
- [ ] T028 [US1] Wire thin route delegating to screen in `src/app/index.tsx`

**Checkpoint**: US1 completo — criar lista e navegar com id retornado.

---

## Phase 4: User Story 2 — Detalhe da lista (Priority: P2)

**Goal**: Carregar GET por id; skeleton; cabeçalho condicional; itens vazios; rodapé fixo tabular; 404/400/rede com painel.

**Independent Test**: M2/M6/M7 em `quickstart.md` — totais zerados; erros sem dados falsos.

### Tests for User Story 2

- [ ] T029 [P] [US2] Hook tests (loading→ready empty items, not_found, invalid_id, network retry) in `src/features/shopping-lists/__tests__/use-shopping-list-detail.test.ts`

### Implementation for User Story 2

- [ ] T030 [US2] Implement `useShoppingListDetail` (parse id, GET, phases) in `src/features/shopping-lists/hooks/useShoppingListDetail.ts`
- [ ] T031 [P] [US2] Implement `ListDetailHeader` in `src/features/shopping-lists/components/ListDetailHeader.tsx`
- [ ] T032 [P] [US2] Implement `ListDetailFooter` (financial tokens + tabular-nums) in `src/features/shopping-lists/components/ListDetailFooter.tsx`
- [ ] T033 [P] [US2] Implement `ListDetailEmptyItems` copy in `src/features/shopping-lists/components/ListDetailEmptyItems.tsx`
- [ ] T034 [P] [US2] Implement `ListDetailSkeleton` (header + footer) in `src/features/shopping-lists/components/ListDetailSkeleton.tsx`
- [ ] T035 [US2] Compose `ShoppingListDetailScreen` per phase union in `src/features/shopping-lists/screens/ShoppingListDetailScreen.tsx`
- [ ] T036 [US2] Add thin dynamic route in `src/app/shopping-lists/[id].tsx`

**Checkpoint**: US1 + US2 funcionam de ponta a ponta (criar → detalhe).

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Gates da constituição e validação do quickstart.

- [ ] T037 Constitution Gate 1: confirm zero matches `rg '\bundefined\b' src/`
- [ ] T038 Constitution Gate 2: verify no `services/` or `storage/` imports under `src/features/shopping-lists/{components,screens}` and thin `src/app` routes
- [ ] T039 Constitution Gate 3: `npx tsc --noEmit` and `npx expo lint` with zero errors/warnings
- [ ] T040 Constitution Gate 4: `npm test` all green for `src/features/shopping-lists/__tests__/`
- [ ] T041 Run manual scenarios M1–M7 from `.specify/specs/001-create-list-detail/quickstart.md` and note results in PR description

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: início imediato
- **Foundational (Phase 2)**: depende de Phase 1 (Jest para T019–T023)
- **US1 (Phase 3)**: depende de Phase 2
- **US2 (Phase 4)**: depende de Phase 2; integração end-to-end ideal após US1 (T028)
- **Polish (Phase 5)**: depende de US1 + US2

### User Story Dependencies

- **US1 (P1)**: só Foundation — MVP entregável sem US2 apenas se navegação for testada com id mock (cenário completo exige US2)
- **US2 (P2)**: logicamente independente para GET isolado; fluxo produto P1→P2 sequencial

### Within Each User Story

- Testes do hook antes ou em paralelo estreito com implementação do hook
- Componentes [P] em paralelo; screen integra por último na story
- Rota thin por último na story

### Parallel Opportunities

- Phase 1: T002 ∥ T003
- Phase 2: T004–T007 ∥; T010–T011 ∥; T013–T018 ∥; T019–T023 ∥ após use-cases
- US1: T024 ∥ T026 enquanto T025 em progresso (coordenação no hook)
- US2: T031–T034 em paralelo antes de T035

---

## Parallel Example: User Story 2

```bash
# Componentes em paralelo:
# T031 ListDetailHeader.tsx
# T032 ListDetailFooter.tsx
# T033 ListDetailEmptyItems.tsx
# T034 ListDetailSkeleton.tsx
# Depois: T035 ShoppingListDetailScreen.tsx → T036 [id].tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 + Phase 2
2. Complete Phase 3 (US1)
3. **STOP and VALIDATE**: quickstart M1, M4, M5 + testes US1
4. Demo criar lista (navegação requer US2 ou stub temporário — preferir completar US2 logo em seguida)

### Incremental Delivery

1. Setup + Foundational → base pronta
2. US1 → criar + navegação
3. US2 → detalhe completo
4. Polish → gates + M1–M7

### Parallel Team Strategy

- Dev A: Foundation UI (T004–T007) + use-cases
- Dev B: services/http (T008–T012)
- Após Foundation: Dev A US1, Dev B US2 componentes; integrar screens em série

---

## Notes

- Não importar `services/` em `components/` ou `screens/` (constituição)
- `router.replace` no 201 conforme `contracts/routes.md`
- Padding inferior 128 na área rolável do detalhe (`docs/design-system.md`)
- Commit após cada task ou grupo lógico; parar em cada **Checkpoint**