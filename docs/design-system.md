# Design System — comprasapp-mobile

Guia oficial de componentes, layout e interação. Extraído da estrutura e da ergonomia do
protótipo `docs/references/prot_tipo_ux_lista_de_compras_mvp.html` (inspiração aprovada, não
especificação pixel-a-pixel) e alinhado à constituição (Princípio IV) e à skill UI/UX Pro Max.

**Tokens**: `src/shared/theme/tokens.ts`

## Decisões que prevalecem sobre o HTML

| Origem | O que o protótipo faz | O que o app adota |
|--------|------------------------|-------------------|
| Marca | CTA, progresso e “dentro da meta” em esmeralda | Ação, progresso e destaque de gasto em **vermelho `#FF0600`** |
| Meta cumprida / economia | Mesmo verde do CTA | Verde semântico (`success`) para não confundir com o botão |
| Tipografia | Inter 400–800 | Inter (fiel ao protótipo). Rubik/Nunito da skill ficam como alternativa se Inter não carregar |
| Alvos | Stepper 32, voltar 36, checkbox visual 28 | Visual compacto do protótipo + **área de toque ≥ 48 dp** (`hitSlop` ou linha inteira) |
| Números | Sem `tabular-nums` | Obrigatório em todo valor monetário e quantidade |
| Ícones | Phosphor | Lucide (`lucide-react-native`), mesmos papéis |
| Dark mode | Só o header do Modo Mercado | Light por padrão. Header escuro só no Modo Mercado |

Anti-padrões (skill + constituição): glassmorphism como superfície principal, emoji como ícone,
spinner genérico, tela em branco, scale que desloque o layout de listas, dark mode global.

---

## 1. Paleta

### Superfícies

| Token | Valor | Uso no protótipo |
|-------|--------|------------------|
| `background.canvas` | `#F8FAFC` | Fundo de Minhas Listas e Montagem (`slate-50`) |
| `background.canvasEmphasis` | `#F1F5F9` | Fundo do Modo Mercado (`slate-100`) |
| `background.surface` | `#FFFFFF` | Cards, headers claros, sheets, rodapés |
| `background.sunken` | `#F1F5F9` | Input de adicionar, stepper, campos de sheet |
| `background.inverse` | `#0F172A` | Header do Modo Mercado e botão “Ir ao Mercado” |
| `background.inverseMuted` | `#1E293B` | Botões sobre o header escuro |
| `background.overlay` | `rgba(15,23,42,0.60)` | Scrim de bottom sheet |
| `background.overlayStrong` | `rgba(15,23,42,0.75)` | Scrim do modal de conclusão |

### Marca (ação e progresso)

| Token | Valor | Uso |
|-------|--------|-----|
| `primary.default` | `#FF0600` | Nova Lista, adicionar, Concluir Compra, fill de progresso, “Total Real” |
| `primary.pressed` | `#CC0500` | Pressed do primary |
| `primary.soft` | `#FFF1F0` | Ação secundária “Modo Mercado” no card |
| `primary.muted` | `#FFE5E4` | Pill de meta quando o destaque é de marca; track suave |
| `primary.onDark` | `#FF8A86` | Eyebrow “Modo Mercado” e ícone do carrinho sobre `#0F172A` |
| `text.onPrimary` | `#FFFFFF` | Label de CTA |

### Texto e borda

| Token | Valor |
|-------|--------|
| `text.primary` | `#0F172A` |
| `text.secondary` | `#475569` |
| `text.tertiary` | `#64748B` |
| `text.muted` | `#94A3B8` |
| `text.inverse` | `#FFFFFF` |
| `text.inverseMuted` | `#CBD5E1` |
| `border.subtle` | `#F1F5F9` |
| `border.default` | `#E2E8F0` |
| `border.strong` | `#CBD5E1` |
| `border.focus` | `#FF0600` |

Contraste mínimo de texto: 4.5:1. Cor nunca é o único sinal (ícone + texto em meta, prioridade e erro).

### Item pendente vs. no carrinho

| Estado | Superfície | Borda | Nome | Checkbox |
|--------|------------|-------|------|----------|
| Pendente (Modo Mercado) | branco | 2 dp `border.default`, raio `lg` | `text.primary` 15/700 | 28 dp, fundo `canvas`, borda `strong`, raio `md` |
| No carrinho | `rgba(226,232,240,0.60)` | `border.default`, opacidade do card 0.85 | `text.tertiary` riscado | 24 dp preenchido `primary.default` + check branco |
| Linha na montagem | branco, divisor `border.subtle` | grupo com borda `default` | `text.primary` 14/700 | stepper, sem checkbox |

Quantidade pendente no mercado: `primary.default`, 12/800. Preço ajustado (diferente do estimado): `success.strong`.

### Alertas de orçamento e prioridade

| Situação | Fundo | Texto |
|----------|-------|-------|
| Dentro da meta / gastou menos | `success.muted` | `success.text` |
| Acima da meta | `danger.muted` | `danger.text` |
| Sem teto | transparente | `text.muted` |
| Essencial | `warning.muted` | `warning.text` |
| Normal (selecionado) | `primary.soft` | `primary.default` |
| Se achar | `background.sunken` | `text.secondary` |
| Diferença zero na conclusão | `border.default` | `text.secondary` |

---

## 2. Tipografia

Família: **Inter** (`typography.fontFamily.sans`), pesos 400, 500, 600, 700, 800.
Fallback: `System`. Carregar com `expo-font` quando o shell de fontes existir.

| Token | Size / line / weight | Uso |
|-------|----------------------|-----|
| `display` | 24 / 30 / 800 | “Minhas Listas” |
| `title` | 18 / 24 / 800 | Título de sheet |
| `cardTitle` | 16 / 22 / 800 | Título do card de lista |
| `headline` | 16 / 22 / 700 | Título da montagem |
| `itemName` | 15 / 20 / 700 | Nome no Modo Mercado |
| `body` | 14 / 20 / 500 | Inputs, meta |
| `bodyStrong` | 14 / 20 / 700 | Preço de linha, labels de sheet |
| `caption` | 12 / 16 / 500 | Loja, data, subtítulo |
| `micro` | 11 / 14 / 600 | “Estimativa atual”, categoria |
| `overline` | 10 / 14 / 700 + tracking | “Modo Mercado”, “Falta pegar” |
| `button` | 14 / 18 / 700 | CTA |
| `buttonCompact` | 12 / 16 / 700 | Ações do card |
| `financial` | 16 / 22 / 800 | Estimativa na montagem |
| `financialLarge` | 20 / 26 / 800 | Total no carrinho e total real |
| `quantity` | 12 / 16 / 800 | Stepper e quantidade |

### `tabular-nums`

Obrigatório em: estimativa, total no carrinho, “/ est.”, subtotal de item, preço unitário, quantidade,
percentual de progresso, contagem “N de M”, diferença da conclusão.

```ts
{ fontVariant: ['tabular-nums'] }
```

Aplicar junto de `financial`, `financialLarge` e `quantity`.

---

## 3. Espaço, raio, borda, sombra

Escala (dp), extraída do ritmo Tailwind do protótipo:

`0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 64`

| Contexto | Valor |
|----------|--------|
| Padding da lista / montagem | 16 |
| Padding do mercado | 14 |
| Gap entre cards de lista | 12 |
| Gap entre cards pendentes | 8 |
| Padding do card de lista | 16 |
| Padding da linha de item | 12 |
| Padding do card pendente | 14 |
| Inset inferior da lista (sob o polegar) | 96 (listas) / 128 (montagem e mercado) |

| Raio | dp | Uso |
|------|----|-----|
| `xs` | 6 | Badge de meta, chip de categoria |
| `sm` | 8 | Botão do stepper |
| `md` | 12 | Voltar, campos de sheet, ações do card |
| `lg` | 16 | Card, CTA, input de adicionar, chip |
| `xl` | 24 | Topo do sheet, modal de conclusão |
| `full` | 9999 | Progresso, toast, pill, handle |

Cards: superfície branca, borda 1 dp `border.default`, sombra `elevation.card` (quase flat).
Item pendente: borda **2 dp**.

| Elevação | Sombra | Uso |
|----------|--------|-----|
| `quickAdd` | `0 -4 20 rgba(0,0,0,0.04)` | Barra de adicionar |
| `footer` | `0 -6 24 rgba(0,0,0,0.08)` | Rodapé do Modo Mercado |
| `autocomplete` | sombra alta, raio 16 | Sugestões acima do input |
| `sheet` | sombra forte | Bottom sheets |

---

## 4. Alvos de toque

Constituição: mínimo **48×48 dp**. O protótipo desenha controles menores; a área clicável completa os 48.

| Controle | Visual | Área de toque |
|----------|--------|----------------|
| Checkbox pendente | 28 | A linha inteira do card (≥ 56 de altura) |
| Checkbox no carrinho | 24 | A linha inteira |
| Stepper − / + | 32 | `hitSlop` 8 em cada lado → 48. Ícone vira lixeira quando qty ≤ 1 (un) |
| Voltar / editar | 36 | `hitSlop` até 48 |
| Fechar sheet | 32 | `hitSlop` até 48 |
| Adicionar (+) | 48×48 | já no mínimo |
| CTA “Concluir Compra” / “Salvar” | altura ≥ 48, largura total | zona do polegar |
| Ações do card (Editar / Modo Mercado) | altura ≥ 48 | o protótipo usa `py-2`; o app sobe para 48 |

Gap entre alvos adjacentes ≥ 8 dp. `Pressable` (não `TouchableOpacity`). Pressed: opacity 0.92 em 150 ms, sem scale que empurre a lista. CTA pode usar scale 0.98 só no próprio botão.

---

## 5. Componentes

Primitives em `src/shared/ui/`, sem regra de compra. Features compõem estes blocos.

### Button

- **Primary**: fundo `primary.default`, texto `onPrimary`, raio `lg`, altura ≥ 48, peso 700.
- **Inverse**: fundo `background.inverse` ( “Ir ao Mercado” ).
- **Soft**: fundo `primary.soft`, texto `primary.default` ( “Modo Mercado” no card ).
- **Neutral**: fundo `sunken`, texto `secondary` ( “Editar Itens” ).
- **Danger**: fundo `danger.soft`, texto `danger.text`, ícone de lixeira. Nunca ocupa o CTA principal sozinho.
- **Disabled**: opacity 0.4, sem haptic.

### Card de lista

Branco, raio `lg`, padding 16, borda `default`.
Topo: título 16/800, loja em `text.secondary`, data em `text.muted`, menu 36 dp.
Meio: “N/M itens pegos” + valor estimado (`tabular-nums`) + barra 8 dp (track `sunken`, fill `primary`).
Base: duas ações lado a lado, separadas por `border.subtle`.

### Linha de item (montagem)

Grupo por categoria: overline `text.tertiary` + contagem. Bloco branco com divisores.
Nome + ponto âmbar se essencial. Meta: preço/un e subtotal.
Stepper: trilho `sunken`, botões brancos 32 visuais.

### Card pendente (mercado)

Toque principal marca o item (optimistic). Coluna direita, separada por borda, abre o sheet de preço real.
Preço em `tabular-nums`.

### Card no carrinho

Opacidade 0.85, nome riscado, “Ajustar R$” sublinhado em `success.strong`. Seção colapsável “No carrinho (N)”.

### Input

Fundo `sunken`, borda transparente, foco: fundo branco + borda `primary`. Raio `lg` na barra rápida, `md` nos sheets. Teclado numérico em preço e quantidade.

### Chip frequente

Pill, fundo `sunken`, “+” em `primary`. Um toque adiciona.

### Bottom sheet

Scrim `overlay`, topo raio `xl`, handle 40×4 `border.default`, padding 20. Animação 250 ms `cubic-bezier(0.16, 1, 0.3, 1)`. Sheets: Nova/Editar lista, Detalhes do item, Ajustar preço real.

### Modal de conclusão

Centralizado, raio `xl`, ícone em círculo `primary.soft`. Resumo: itens, estimado, **Total Real** em `financialLarge` + `primary` + `tabular-nums`. Banner de diferença (verde / âmbar / neutro). CTA inverso “Voltar para Minhas Listas”.

### Toast

`background.inverse` 95%, texto branco, pill, 2,2 s, topo. Não bloqueia o polegar.

### Skeleton

Retângulos `skeleton.base` → `skeleton.highlight`, 1000 ms. Sem pulse se reduced motion. Espelha o layout da tela (card, linha ou pendente), nunca um spinner central.

### Header do Modo Mercado

Fundo `inverse`. Eyebrow “Modo Mercado” em `primary.onDark`. Título branco central. Toggle Corredor / Corrida à direita. Progresso: track `inverseMuted`, fill `primary`, percentual em `primary.onDark`.

### Rodapé financeiro (fixo)

Superfície branca, borda superior `default`, sombra `footer`, acima da safe area.
Esquerda: “No carrinho agora” + total `financialLarge` + “/ est. R$” em `text.muted` (`tabular-nums`).
Direita: pill de meta (verde ou rosa).
Abaixo: CTA “Concluir Compra” largura total.
A lista reserva `marketBottomInset` para não ficar atrás do rodapé.

---

## 6. Fluxo das três telas

### 6.1 Minhas Listas

Header branco: saudação 12/`muted`, título display, CTA “Nova Lista” à direita.
Lista de cards. Toque no corpo abre a montagem. Menu abre o sheet da lista. “Modo Mercado” entra direto na execução.

| Estado | O que mostrar |
|--------|----------------|
| **loading** | 3 skeleton cards (título, barra, duas ações) |
| **empty** | Ícone em caixa 56 `sunken`, “Nenhuma lista ativa”, texto de apoio, CTA “Criar Lista” |
| **error / offline** | Banner `warning` ou `danger` com “Tentar de novo”. Se houver cache, mostrar os cards abaixo do banner |
| **success** | Cards com progresso e as duas ações |

### 6.2 Detalhe / edição da lista

Header compacto: voltar, título, subtítulo (loja • N itens), botão inverso “Ir ao Mercado”.
Faixa de resumo: “Estimativa atual” + valor, badge Dentro/Acima da meta.
Chips frequentes (1 toque). Itens agrupados por categoria.
Barra fixa inferior: input “Adicionar item” + botão 48. Autocomplete sobe acima do input (máx. 192 dp).

| Estado | O que mostrar |
|--------|----------------|
| **loading** | Skeleton do resumo + 2 grupos de 3 linhas |
| **empty** | “Lista vazia” no miolo; chips e barra de adicionar continuam visíveis |
| **error / offline** | Banner com retry; edição local segue (optimistic) e sincroniza depois |
| **success** | Grupos + stepper |

Sheet de item: nome, quantidade, unidade (un, kg, L, pct, cx), categoria/corredor, preço estimado, prioridade (Essencial / Normal / Se achar), Excluir + Salvar.

### 6.3 Modo Mercado + conclusão

Header escuro com progresso. Miolo: “Falta pegar” (agrupado por corredor ou lista corrida) e “No carrinho” colapsável.
Rodapé fixo com totais e “Concluir Compra”.
Marcar item ou confirmar preço real atualiza o total na hora, com haptic leve. Preço confirmado marca o item.

| Estado | O que mostrar |
|--------|----------------|
| **loading** | Skeleton de 4 cards pendentes; rodapé com valores em skeleton |
| **empty** | Lista sem itens: mensagem + ação “Voltar para editar”. Rodapé sem CTA de concluir |
| **error / offline** | Banner; checks já feitos permanecem. Falha irrecuperável reverte o último toggle e dispara haptic de erro |
| **success** | Pendentes + carrinho + rodapé |
| **tudo no carrinho** | Banner `success.soft`: “Tudo no carrinho!” (ícone Lucide, sem emoji). CTA de concluir segue ativo |
| **conclusão** | Modal de resumo. Falha ao arquivar: modal permanece, banner `danger`, botão de retry |

---

## 7. Feedback

| Ação | Haptic | Visual |
|------|--------|--------|
| Marcar / desmarcar | `impact` light | Check imediato (optimistic) |
| ± quantidade | `selection` | Número tabular atualiza no lugar |
| Adicionar por chip ou barra | `impact` light | Toast |
| Concluir compra | `notification` success | Modal |
| Reversão de sync | `notification` error | Item volta ao estado anterior + toast |

Reduced motion: sem pulse de skeleton e sem slide do sheet (aparece direto).

---

## 8. Checklist

- [ ] Primária `#FF0600` só em ação, progresso e total real
- [ ] Meta ok em verde; estouro em rosa
- [ ] Pendente branco vs. carrinho cinza riscado
- [ ] Header escuro apenas no Modo Mercado
- [ ] Ações principais na zona inferior do polegar
- [ ] Alvos ≥ 48 dp
- [ ] Valores com `tabular-nums`
- [ ] Quatro estados em cada tela
- [ ] Lucide, sem emoji de UI
- [ ] View só consome tokens — sem hex solto na feature
