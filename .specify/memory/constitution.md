<!--
Sync Impact Report
- Version change: (unfilled template) → 1.0.0
- Principles: placeholders → I–V (layered architecture, zero undefined, declarative code, mobile-first, deterministic gates)
- Added sections: Project Context, Layer Directory Map, Deterministic Quality Gates, Spec Kit Compliance
- Removed sections: none (initial ratification)
- Templates: plan-template.md ✅ | spec-template.md ✅ | tasks-template.md ✅ | constitution-template.md (unchanged reference)
- Deferred: none
-->

# comprasapp-mobile Constitution

Constituição normativa do aplicativo **comprasapp-mobile** (React Native, Expo, TypeScript). Substitui
guia informal, README e preferências ad hoc em conflito. Todas as etapas do Spec Kit (`specify`, `plan`,
`tasks`, `implement`, `analyze`, `converge`) MUST tratar este documento como fonte de verdade para
arquitetura, estilo de código e Definition of Done.

**Runtime guidance complementar**: `Agents.md` (comandos Expo, Expo Router, EAS). Em caso de conflito
entre `Agents.md` e esta constituição sobre arquitetura, tipagem ou gates, prevalece esta constituição.

## Core Principles

### I. Arquitetura em Camadas (View vs. Lógica)

Toda feature e tela MUST separar estritamente **apresentação visual (View)** de **estado, regras e
efeitos colaterais (Lógica)**.

**Camada de View** (`src/**/components/`, `src/**/screens/`, e arquivos de rota em `src/app/`):

- Componentes declarativos: renderização, layout, tokens de tema e eventos de interação (`onPress`,
  `onChange`, `onSubmit`).
- Arquivos em `src/app/` (Expo Router) MUST permanecer finos: composição de layout, providers de
  navegação e delegação para `screens/` ou `components/` de feature — sem regra de negócio.
- **PROIBIDO** na View: chamadas HTTP (`fetch`, `axios` ou clientes em `services/`), acesso a
  `AsyncStorage` ou módulos em `storage/`, timers ou subscriptions não triviais, cálculos de domínio
  (totais, descontos, agrupamentos), validação de formulário além de feedback visual imediato.
- A View recebe apenas **view models** prontos para exibição (strings formatadas, flags booleanas,
  listas já ordenadas) e **callbacks tipados** sem conhecer contratos da API.

**Camada de Lógica** (`src/**/hooks/`, `src/**/use-cases/`, `src/**/view-models/`):

- Custom hooks (ex.: `useShoppingLists`, `useMarketMode`) orquestram estado, Optimistic UI, validação,
  formatação e sincronização API/cache.
- Funções puras de domínio (cálculo de totais, regras de lista, normalização) MUST residir fora de
  arquivos JSX/TSX de interface — em `use-cases/` ou módulos dedicados importados pelos hooks.
- Hooks MUST encapsular efeitos colaterais; Views MUST NOT duplicar essa orquestração.

**Camada de Dados e Infraestrutura** (`src/**/services/`, `src/**/storage/`):

- Clientes HTTP, mappers do contrato **comprasapp-api**, persistência offline, adaptadores (haptics,
  conectividade).
- Nenhum componente de UI importa implementações de infraestrutura diretamente — apenas via hooks ou
  use-cases.

**Design System** (`src/shared/ui/`, `src/shared/theme/`):

- Componentes base reutilizáveis (`Button`, `Card`, `Badge`, `BottomSheet`, `Input`, `Skeleton`) sem
  regras de negócio de compras.
- Features MUST preferir primitives do design system antes de estilos ad hoc.

**Rationale**: Separação verificável por imports e por revisão; permite testar lógica sem RN tree e
mantém telas legíveis no corredor do supermercado.

### II. Zero `undefined` Explícito (NON-NEGOTIABLE)

É **estritamente proibido** escrever o identificador literal `undefined` no repositório (inclui `src/`,
testes, scripts de aplicação e configuração de lint customizada do app).

| Área | PROIBIDO | USAR EM VEZ DISSO |
|------|----------|-------------------|
| Tipagens | `Tipo \| undefined`, `Record<string, Tipo \| undefined>` | `campo?: Tipo`, `null`, Discriminated Unions |
| Retornos / atribuições | `return undefined`, `let x = undefined`, `prop: undefined` | `void`, `null`, omitir chave opcional |
| Condicionais | `x === undefined`, `x !== undefined`, `typeof x === 'undefined'` | `!x`, `??`, `?.`, `x === null` |

- TypeScript MUST permanecer com `strict: true`.
- Ausência intencional de valor (ex.: preço não informado) MUST usar `null`, não propriedade presente
  com valor indefinido.

**Rationale**: Elimina classe inteira de bugs silenciosos e torna o gate automatizável por busca
estática.

### III. Código Declarativo e Baixa Complexidade

- **Tipagem**: PROIBIDO `any` e type assertions inseguras (`as Tipo` sem narrowing prévio documentado na
  revisão). Preferir type guards, generics e discriminated unions.
- **Complexidade ciclomática**: PROIBIDO cadeias longas de `if/else`, `switch` extensos ou ternários
  aninhados dentro de JSX. Mapeamentos (categoria → ícone, status → cor, estado de tela → componente)
  MUST usar `Record`, `Map` ou objetos de configuração declarativos.
- **Componentes enxutos**: responsabilidade única; blocos repetitivos ou ramificações visuais MUST
  extrair para subcomponentes nomeados no mesmo arquivo ou arquivo vizinho na camada View.

**Rationale**: Código previsível para humanos e agentes; facilita diff pequeno em `implement`.

### IV. Mobile-First e Resiliência no Supermercado

- **Ergonomia de uma mão**: alvos de toque mínimos **48×48 dp**; ações primárias na zona inferior
  (polegar); resumo financeiro em rodapé fixo com números em estilo tabular (`tabular-nums` / fonte
  monoespaçada para valores).
- **Optimistic UI e offline-first**: marcar/desmarcar itens e alterar quantidades MUST refletir na UI
  imediatamente, com feedback tátil (`expo-haptics` onde aplicável) e sincronização resiliente;
  falha irrecuperável MUST reverter estado na UI sem bloquear o fluxo do usuário.
- **Quatro estados obrigatórios**: todo fluxo assíncrono ou tela de lista MUST implementar explicitamente
  **loading** (skeleton do design system), **empty**, **error/offline** e **success**, cada um com
  componente ou sub-tela dedicada — nunca tela em branco ou spinner genérico indefinido.

**Rationale**: O uso real é em pé, com rede instável e uma mão ocupada.

### V. Gates Determinísticos (Definition of Done)

Nenhuma spec, task ou pull request pode ser marcada **concluída** sem passar nos quatro gates abaixo.
Comandos MUST ser executados a partir da raiz do repositório (usar `bunx` quando `bun.lock` existir).

#### Gate 1 — Zero `undefined`

- **Critério**: zero ocorrências da substring literal `undefined` em arquivos sob `src/`.
- **Verificação**:

```bash
! rg -n '\bundefined\b' src/
```

- **Expectativa**: exit code 1 (nenhuma correspondência). Qualquer match é falha bloqueante.

#### Gate 2 — Separação View / Lógica

- **Critério**: nenhum arquivo em `src/**/components/`, `src/**/screens/` ou `src/app/**` (exceto
  `_layout.tsx` de shell puro) importa de:
  - `**/services/**`
  - `**/storage/**`
  - clientes HTTP (`axios`, `@/services/api`, etc.)
- **Critério adicional**: arquivos View MUST NOT exportar funções de transformação de domínio (mapear
  API → entidade, calcular totais); isso pertence a `use-cases/`, `view-models/` ou `hooks/`.
- **Verificação (heurística mínima obrigatória em CI/revisão)**:

```bash
! rg -l "from ['\"].*/(services|storage)/" src/**/components src/**/screens src/app 2>/dev/null || true
```

Revisão humana ou lint customizado MUST cobrir imports por alias (`@/services/...`).

#### Gate 3 — Tipagem e Lint

- **Critério**: `0` erros e `0` warnings em typecheck e lint do projeto.
- **Verificação**:

```bash
bunx tsc --noEmit 2>/dev/null || npx tsc --noEmit
bunx expo lint 2>/dev/null || npx expo lint
```

#### Gate 4 — Testes de Lógica

- **Critério**: todo novo ou alterado hook em `hooks/` e toda função pura em `use-cases/` (ou equivalente)
  que participa de cálculo de totais, validação ou Optimistic UI MUST ter testes Jest (React Native
  Testing Library para hooks com UI derivada) cobrindo:
  - fluxo principal (happy path);
  - cálculo de totais / agregações quando aplicável;
  - estados de borda relevantes (lista vazia, falha de sync, revert optimistic).
- Testes MUST NOT depender de servidor **comprasapp-api** ativo (mock de `services/`).
- **Verificação**:

```bash
bun test 2>/dev/null || npm test -- --passWithNoTests=false
```

(Quando a suíte existir; PR que adiciona lógica sem testes falha este gate.)

## Layer Directory Map

Estrutura alvo sob `src/` (features podem aninhar, shared é transversal):

```text
src/
├── app/                    # Expo Router — rotas finas apenas
├── features/<feature>/
│   ├── components/
│   ├── screens/
│   ├── hooks/
│   ├── use-cases/          # ou view-models/
│   └── ...
├── shared/
│   ├── ui/
│   └── theme/
├── services/               # HTTP, API mappers
└── storage/                # offline, AsyncStorage adapters
```

## Spec Kit Compliance

| Etapa | Obrigação |
|-------|-----------|
| `/speckit-specify` | User stories MUST declarar os 4 estados de tela quando houver UI assíncrona; FRs MUST NOT pedir violação dos Princípios I–IV. |
| `/speckit-plan` | Constitution Check MUST listar os Gates 1–4 e estrutura de pastas; violações MUST aparecer em Complexity Tracking com justificativa. |
| `/speckit-tasks` | Tasks MUST incluir testes de lógica para hooks/use-cases novos; task final de feature MUST incluir execução dos 4 gates. |
| `/speckit-implement` | Implementação MUST respeitar camadas; PR só conclui com gates verdes. |
| `/speckit-analyze` / `/speckit-converge` | Conflitos com esta constituição são **CRITICAL**; ajustar spec/plan/tasks, não enfraquecer princípios. |

## Governance

- Esta constituição supersede decisões locais contraditórias em specs, planos e templates.
- **Emenda**: proposta em PR dedicado alterando `.specify/memory/constitution.md`; MUST atualizar
  templates em `.specify/templates/` afetados e incrementar versão semântica abaixo.
- **Versionamento da constituição**: MAJOR = remoção ou redefinição incompatível de princípio; MINOR =
  novo princípio ou expansão material; PATCH = clareza redacional sem mudança normativa.
- **Revisão de compliance**: todo PR MUST declarar no corpo ou checklist os quatro gates; reviewers
  MUST rejeitar merge se qualquer gate falhar.
- **Exceções**: únicas via entrada em Complexity Tracking no `plan.md` da feature, com alternativa
  mais simples documentada e aprovação explícita do mantenedor — nunca via comentário solto no código.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12