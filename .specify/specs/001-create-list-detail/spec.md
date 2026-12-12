# Feature Specification: Spec 01 — Criar lista e abrir detalhe

**Feature Branch**: `001-create-list-detail`

**Created**: 2026-12-12

**Status**: Draft

**Input**: Criar uma lista de compras e visualizar o detalhe da lista recém-criada, limitado às
operações já disponíveis no backend (criar lista e consultar por identificador). Seguir
`constitution.md` e `docs/design-system.md` (tokens em `src/shared/theme/tokens.ts`).

## Scope

### In scope

- **Tela 01 — Criar lista**: formulário com título obrigatório e estabelecimento opcional; envio ao
  backend; navegação para o detalhe após sucesso.
- **Tela 02 — Detalhe da lista recém-criada**: cabeçalho com metadados, área de itens vazia (conteúdo
  esperado nesta entrega), rodapé fixo com totais e contagem.
- Integração com **criar lista** e **obter lista por id** conforme contrato publicado da
  comprasapp-api (corpo de requisição/resposta e códigos de erro descritos em *Integration
  Boundary*).
- Quatro estados de tela por fluxo: loading, empty, error/offline, success (constituição Princípio
  IV).
- Separação View vs. lógica: telas e componentes só consomem view model e callbacks; validação,
  chamadas remotas e formatação ficam fora da View.

### Out of scope (explicitly excluded)

- Listar todas as listas, listas concluídas, renomear, excluir lista.
- Adicionar, editar ou remover itens; stepper de quantidade; unidades; categoria; preço por item.
- Progresso real de compra, Modo Mercado e qualquer fluxo além das duas telas acima.

## Integration Boundary *(dependency — comprasapp-api)*

Referência de contrato: `comprasapp-api` feature `003-create-shopping-list`
(`contracts/shopping-lists.http.md`).

| Operação | Método e rota | Sucesso | Erros relevantes |
|----------|---------------|---------|------------------|
| Criar lista | `POST /shopping-lists` | `201` — `id` (24 hex), `title`, `establishment` (string ou `null`), `status` `active`, `createdAt` = `updatedAt` | `400` + `INVALID_DATA` — nenhuma lista criada |
| Detalhe | `GET /shopping-lists/:id` | `200` — metadados + `items` `[]`, totais `"0.00"`, contagens `0`, `finalAmount` `null`, `completedAt` `null`, `status` `active` | `400` + `INVALID_DATA` (id inválido); `404` + `LIST_NOT_FOUND` |

**Regras de entrada (criação)**:

- `title`: obrigatório; após `trim`, comprimento 1–80.
- `establishment`: opcional; omitido, string vazia ou só espaços → gravado como `null`; se informado
  após `trim`, comprimento 1–80.

**Identificador**: exatamente 24 caracteres hexadecimais minúsculos (`^[0-9a-f]{24}$`).

**Modelagem de ausência no app**: estabelecimento ausente, valor final e data de conclusão são
representados como `null`, nunca como valor explícito “não definido” no código-fonte (constituição
Princípio II).

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Criar uma nova lista (Priority: P1)

Como comprador, quero registrar o nome da minha lista e, se quiser, o estabelecimento, para começar
uma lista de compras e ir direto ao detalhe dela.

**Why this priority**: Sem criar lista não há objeto para abrir; é o núcleo do MVP desta spec.

**Independent Test**: Preencher título válido, enviar formulário com API disponível, confirmar que o
usuário chega ao detalhe com o mesmo identificador retornado e status ativo.

**Acceptance Scenarios**:

1. **Given** o formulário inicial (estado empty), **When** o usuário informa título com 1–80
   caracteres após trim e deixa estabelecimento em branco e confirma, **Then** a lista é criada como
   ativa, o identificador tem 24 caracteres hex, `createdAt` e `updatedAt` coincidem, e o usuário
   navega para a Tela 02 com esse identificador.
2. **Given** o formulário inicial, **When** o usuário informa título válido e estabelecimento com 1–80
   caracteres após trim e confirma, **Then** a lista é criada com estabelecimento preenchido e o
   usuário navega para o detalhe.
3. **Given** dados inválidos rejeitados pelo backend (`INVALID_DATA`), **When** o usuário envia o
   formulário, **Then** nenhuma lista nova é criada e a mensagem de erro aparece no contexto do
   formulário (campos ou resumo), com possibilidade de corrigir e tentar de novo.
4. **Given** falha de rede ou indisponibilidade do serviço no envio, **When** o usuário tenta criar,
   **Then** o formulário preserva o que digitou, exibe estado error/offline e oferece retry sem
   spinner genérico isolado.

---

### User Story 2 — Ver detalhe da lista recém-criada (Priority: P2)

Como comprador, quero ver o nome da lista, o estabelecimento quando existir, e um resumo financeiro
zerado, para confirmar que a lista foi criada corretamente antes de adicionar itens (futuro).

**Why this priority**: Valida o resultado da criação e prepara o layout de montagem com lista vazia.

**Independent Test**: Abrir detalhe com identificador válido retornado na criação (ou deep link de
teste); conferir cabeçalho, lista de itens vazia e rodapé com totais zerados.

**Acceptance Scenarios**:

1. **Given** um identificador válido de lista existente, **When** a Tela 02 carrega, **Then** o
   cabeçalho mostra o título; o estabelecimento só aparece se não for `null`; a área de itens está
   vazia (empty de conteúdo, success de fluxo); o rodapé fixo mostra Total Estimado e total no
   carrinho formatados com alinhamento numérico tabular, contagem de itens zerada, e demais totais
   conforme API (`estimatedTotal` e `cartTotal` `"0.00"`, contagens `0`, `finalAmount` e `completedAt`
   ausentes como `null` no modelo).
2. **Given** identificador inexistente mas bem formado, **When** a Tela 02 carrega, **Then** o usuário
   vê error/offline com `LIST_NOT_FOUND`, sem alterar dados locais fictícios, com ação voltar e/ou
   retry.
3. **Given** identificador malformado (não 24 hex), **When** a Tela 02 é aberta, **Then** o usuário
   vê error com `INVALID_DATA`, sem persistir estado de sucesso.
4. **Given** carregamento em andamento, **When** o detalhe ainda não chegou, **Then** skeleton cobre
   cabeçalho e rodapé (não tela em branco).

---

### Edge Cases

- Título só com espaços antes do trim → tratado como inválido (não enviar ou bloquear com feedback
  local antes da rede; se enviado, `INVALID_DATA` do backend).
- Estabelecimento só com espaços → normalizado para `null` no payload (omitir ou enviar equivalente
  a ausência conforme contrato API).
- Título ou estabelecimento com 81+ caracteres após trim → inválido (validação local e/ou
  `INVALID_DATA`).
- Usuário toca criar várias vezes → durante loading o botão primário fica desabilitado; apenas uma
  criação em voo.
- Deep link ou navegação com id inválido → erro imediato sem mostrar dados de uma lista anterior como
  se fossem válidos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST permitir informar um título de lista com comprimento entre 1 e 80
  caracteres após remoção de espaços nas extremidades.
- **FR-002**: O sistema MUST permitir informar estabelecimento opcional; valores vazios ou só espaços
  MUST ser persistidos como ausência (`null` no contrato API).
- **FR-003**: Quando informado, o estabelecimento MUST ter entre 1 e 80 caracteres após trim.
- **FR-004**: Após criação bem-sucedida (`201`), o sistema MUST navegar para o detalhe usando o
  identificador retornado (24 hex) sem exigir passo intermediário de listagem.
- **FR-005**: Em `400 INVALID_DATA` na criação, o sistema MUST NOT tratar como sucesso nem navegar ao
  detalhe; MUST exibir erro compreensível no formulário.
- **FR-006**: Na Tela 02, o sistema MUST exibir título sempre; MUST exibir estabelecimento somente
  quando o valor não for `null`.
- **FR-007**: O rodapé fixo MUST mostrar rótulos “Total Estimado” e total no carrinho, valores
  monetários com apresentação tabular, e contagem de itens, refletindo a resposta da API nesta
  entrega (zeros).
- **FR-008**: Para `404 LIST_NOT_FOUND`, `400 INVALID_DATA` no detalhe, ou falha de rede, o sistema
  MUST entrar em estado error/offline com voltar e/ou retry, sem misturar com dados de sucesso.
- **FR-009**: Camadas de apresentação MUST receber apenas view models (textos formatados, flags de
  visibilidade, estados de tela) e callbacks; MUST NOT executar chamadas remotas nem regras de
  validação de domínio.

### Key Entities

- **Shopping list (resumo criação)**: identificador, título, estabelecimento opcional (`null` se
  ausente), status (`active` nesta entrega), `createdAt`, `updatedAt`.
- **Shopping list (detalhe)**: campos do resumo mais `items` (lista vazia), `estimatedTotal`,
  `cartTotal`, `itemCount`, `pendingItemCount`, `cartItemCount`, `finalAmount` (`null`), `completedAt`
  (`null`).
- **Erro de API**: código (`INVALID_DATA`, `LIST_NOT_FOUND`), mensagem legível, detalhes opcionais.

### UI & Screen States *(mandatory when feature has async data or lists)*

#### Tela 01 — Criar lista

| Estado | Comportamento |
|--------|----------------|
| **Empty** | Formulário inicial limpo; sem catálogo ou listagem de outras listas. |
| **Loading** | Durante envio: botão primário desabilitado (opacity 0.4, sem haptic); sem spinner genérico em tela cheia. |
| **Error / offline** | Rede indisponível ou resposta de erro (incl. `INVALID_DATA`): mensagem clara, dados do formulário preservados, ação retry. |
| **Success** | Transição imediata para Tela 02 com o novo identificador (não permanece como “sucesso” na mesma tela). |

#### Tela 02 — Detalhe

| Estado | Comportamento |
|--------|----------------|
| **Loading** | Skeleton do cabeçalho e do rodapé (`shared/ui` Skeleton), fundo `background.canvas`. |
| **Empty** | `items` vazios: área central sem linhas de produto; não é falha — é o conteúdo esperado pós-criação. |
| **Error / offline** | 404, 400 ou rede: painel de erro dedicado, voltar e retry; não renderizar cabeçalho/rodapé como sucesso. |
| **Success** | Metadados corretos, totais zerados, rodapé fixo visível (`elevation.footer`), padding inferior ≥ 128 dp na área rolável para não ocultar conteúdo sob o polegar. |

**Design system (obrigatório nesta feature)**:

- Tokens de cor, tipografia e espaçamento a partir de `src/shared/theme/tokens.ts` e
  `docs/design-system.md`.
- CTA primário: `Button` primary, altura ≥ 48 dp, raio `lg`, cor `primary.default` (`#FF0600`).
- Valores monetários e contagens no rodapé: tokens `financial` / `financialLarge` + `tabular-nums`.
- Rodapé: superfície `background.surface`, sombra `elevation.footer`.
- Proibido: spinner genérico como único feedback, tela em branco durante carregamento.

### Constitution Alignment *(mandatory)*

- **FR-C01**: Arquivos em `screens/` e `components/` MUST NOT import `services/` ou `storage/`.
- **FR-C02**: Ausência de estabelecimento, `finalAmount` e `completedAt` MUST ser `null` no modelo
  tipado; proibido o identificador literal proibido pela constituição em `src/`.
- **FR-C03**: Botão criar e ações de retry/voltar MUST respeitar alvos ≥ 48 dp e CTA na zona inferior
  (polegar).
- **FR-C04**: Implementação MUST prever testes automatizados de hooks/use-cases (validação de título,
  normalização de estabelecimento, mapeamento de erro) antes do merge (Gate 4).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em condições de rede estável, 95% dos usuários de teste conseguem criar uma lista com
  título válido e chegar ao detalhe em menos de 30 segundos (do abrir formulário até ver o rodapé).
- **SC-002**: 100% dos cenários de aceite das User Stories 1 e 2 são reproduzíveis em teste manual ou
  automatizado de integração mockada, sem depender de funcionalidades fora de escopo.
- **SC-003**: Em cenários de erro (`INVALID_DATA`, `LIST_NOT_FOUND`, offline), 100% das execuções
  mantêm o usuário informado (sem navegação indevida ao detalhe na criação; sem exibir totais de
  sucesso no detalhe quando a carga falhou).
- **SC-004**: Checklist de qualidade desta spec aprovada antes de `/speckit-plan`; plano subsequente
  declara os quatro constitution gates com comandos verificáveis.

## Assumptions

- O app possui URL base configurável para a comprasapp-api (ambiente de dev/staging); autenticação
  não faz parte desta spec (endpoints públicos ou auth já resolvida em outra entrega).
- Não há tela de listagem ainda; a Tela 01 é ponto de entrada ou deep link futuro para “nova lista”.
- Após sucesso na criação, a navegação substitui ou empilha a Tela 02 conforme decisão de UX no
  plano, desde que o identificador na rota seja o retornado no `201`.
- Mensagens de `INVALID_DATA` exibidas ao usuário podem usar `message` do corpo de erro da API quando
  presente.
- Conteúdo de itens vazios na Tela 02 pode ser copy estática (“Nenhum item ainda”) sem CTA de adicionar
  item (fora de escopo).