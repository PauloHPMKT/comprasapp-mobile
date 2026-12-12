# Research: 001-create-list-detail

**Date**: 2026-12-12

## 1. URL base da API

**Decision**: `expo.extra.apiUrl` em `app.json` (ou `app.config.ts` futuro), lido via `expo-constants`
em `services/http/api-client.ts`. Dev default: `http://localhost:3000` (simulador iOS); Android
emulador pode exigir `10.0.2.2` — documentado no quickstart.

**Rationale**: Sem secrets no repo; alinhado a Expo 58 (`expo-constants` já instalado).

**Alternatives considered**:

- `.env` + `babel-plugin` — mais setup; adiar até CI/EAS profiles.
- Hardcode — rejeitado para multi-ambiente.

## 2. Cliente HTTP

**Decision**: Manter **axios** (já em `package.json`) com instância única, interceptors mínimos
(JSON, mapeamento de status → `ApiError` tipado).

**Rationale**: Dependência presente; serviços ficam fora da View.

**Alternatives considered**:

- `fetch` nativo — viável, mas axios já adicionado e simplifica `response.data` typing.

## 3. Rotas Expo Router

**Decision**:

- Tela 01: `src/app/index.tsx` → delega `CreateShoppingListScreen` (entrada MVP sem listagem).
- Tela 02: `src/app/shopping-lists/[id].tsx` → `ShoppingListDetailScreen`.

**Navegação pós-201**: `router.replace(\`/shopping-lists/${id}\`)` para não voltar ao formulário
vazio com “voltar” do sistema.

**Rationale**: `typedRoutes: true` gera tipos para `href`; rota REST-like alinha com API.

**Alternatives considered**:

- `router.push` — mantém formulário na pilha; pior UX pós-criação.
- Grupo `(lists)/new` — válido; adiado para quando existir hub de listas.

## 4. Estados de tela (discriminated unions)

**Decision**: Fases explícitas em hooks, expostas à View como union:

- Create: `idle` | `submitting` | `form_error` | `network_error`
- Detail: `loading` | `ready` | `not_found` | `invalid_id` | `network_error`

`ready` com `items.length === 0` renderiza empty de conteúdo + rodapé success (spec).

**Rationale**: Evita ternários aninhados no JSX (Princípio III); testável em use-cases.

**Alternatives considered**:

- Flags booleanas múltiplas — combinatória e propensa a estados impossíveis.

## 5. Validação título / estabelecimento

**Decision**: `use-cases/validate-create-list-fields.ts` espelha API (trim, 1–80, establishment
opcional). `normalize-establishment-for-api.ts` retorna `null` ou string trimada; payload omite
chave `establishment` quando `null` ou envia `null` conforme contrato API (preferir omitir se API
aceita ambos — contrato API: omitido ou vazio → `null` gravado).

**Rationale**: Feedback rápido offline; reduz 400 evitáveis.

**Alternatives considered**:

- Só validação server-side — pior UX e mais rede.

## 6. Validação de `id` na rota

**Decision**: `parse-shopping-list-id.ts` com regex `^[0-9a-f]{24}$` antes do GET; falha local →
fase `invalid_id` sem chamar rede (opcional) ou GET e tratar 400 — **escolha**: validar localmente
primeiro para erro imediato em deep links malformados; alinhado spec US2.3.

**Rationale**: Menos carga e UX previsível.

## 7. Formatação monetária na View

**Decision**: `map-shopping-list-detail-to-view-model.ts` produz strings já formatadas (`R$ 0,00` ou
`0,00` com prefixo no componente) usando locale `pt-BR`; View só aplica `typography.financial*` +
`fontVariant: ['tabular-nums']`.

**Rationale**: Princípio I — sem cálculo/formatação no JSX.

## 8. Testes

**Decision**: Adicionar **jest-expo** + **@testing-library/react-native** na fase implement;
unitários para todos `use-cases/` listados; hooks testados com `renderHook` e mock de
`shopping-lists.api.ts`.

**Rationale**: Gate 4 constituição; spec SC-002.

**Alternatives considered**:

- Só E2E Detox — pesado para Spec 01; complementar depois.

## 9. Design system primitives

**Decision**: Implementar mínimo em `shared/ui`: `Button`, `Input`, `Skeleton`, wrapper `Screen`
(canvas + SafeArea). Estilos somente via `tokens.ts` / helpers derivados.

**Rationale**: `docs/design-system.md` exige primitives antes de UI de feature.

**Alternatives considered**:

- StyleSheet inline na feature — rejeitado (duplicação e drift de marca).

## 10. Lint / typecheck

**Decision**: Usar `npx tsc --noEmit` e `npx expo lint` (configurar ESLint na implementação se
`expo lint` reportar ausência de config).

**Rationale**: Gate 3.

**Alternatives considered**: —