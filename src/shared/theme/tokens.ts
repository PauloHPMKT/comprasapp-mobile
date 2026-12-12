/**
 * Design tokens — comprasapp-mobile
 * Spec: docs/design-system.md
 * Source of inspiration: docs/references/prot_tipo_ux_lista_de_compras_mvp.html
 * Constitution: Gate 1 (no absent-value literal identifier); strict TypeScript.
 *
 * Brand actions use primary red. The prototype's emerald CTA is remapped here.
 * Emerald remains only for budget-ok and savings (semantic success).
 */

export const colors = {
  primary: {
    default: '#FF0600',
    pressed: '#CC0500',
    muted: '#FFE5E4',
    soft: '#FFF1F0',
    onDark: '#FF8A86',
  },
  background: {
    canvas: '#F8FAFC',
    canvasEmphasis: '#F1F5F9',
    surface: '#FFFFFF',
    sunken: '#F1F5F9',
    inverse: '#0F172A',
    inverseMuted: '#1E293B',
    overlay: 'rgba(15, 23, 42, 0.60)',
    overlayStrong: 'rgba(15, 23, 42, 0.75)',
  },
  border: {
    subtle: '#F1F5F9',
    default: '#E2E8F0',
    strong: '#CBD5E1',
    focus: '#FF0600',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#64748B',
    muted: '#94A3B8',
    inverse: '#FFFFFF',
    inverseMuted: '#CBD5E1',
    onPrimary: '#FFFFFF',
  },
  success: {
    default: '#059669',
    strong: '#047857',
    onDark: '#34D399',
    muted: '#D1FAE5',
    soft: '#ECFDF5',
    text: '#065F46',
    border: '#A7F3D0',
  },
  warning: {
    default: '#F59E0B',
    muted: '#FEF3C7',
    text: '#92400E',
    border: '#FCD34D',
  },
  danger: {
    default: '#E11D48',
    muted: '#FFE4E6',
    soft: '#FFF1F2',
    text: '#BE123C',
  },
  item: {
    pendingSurface: '#FFFFFF',
    pendingBorder: '#E2E8F0',
    pendingCheckbox: '#F8FAFC',
    pendingCheckboxBorder: '#CBD5E1',
    cartSurface: 'rgba(226, 232, 240, 0.60)',
    cartBorder: 'rgba(226, 232, 240, 0.80)',
    cartName: '#64748B',
    cartMeta: '#94A3B8',
    cartOpacity: 0.85,
  },
  skeleton: {
    base: '#E2E8F0',
    highlight: '#F8FAFC',
  },
} as const;

export const typography = {
  fontFamily: {
    sans: 'Inter',
    system: 'System',
  },
  fontVariantTabular: ['tabular-nums'] as const,
  tracking: {
    tight: -0.4,
    normal: 0,
    wider: 0.6,
    widest: 1.4,
  },
  display: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800' as const,
    letterSpacing: -0.4,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '800' as const,
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '800' as const,
  },
  headline: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700' as const,
  },
  itemName: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700' as const,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
  },
  bodyStrong: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700' as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
  micro: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600' as const,
  },
  overline: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '700' as const,
    letterSpacing: 1.2,
  },
  button: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700' as const,
  },
  buttonCompact: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700' as const,
  },
  financial: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '800' as const,
  },
  financialLarge: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '800' as const,
  },
  quantity: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '800' as const,
  },
} as const;

export const spacing = {
  0: 0,
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const radii = {
  none: 0,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const elevation = {
  none: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  quickAdd: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 20,
    elevation: 6,
  },
  footer: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  autocomplete: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
  },
  sheet: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 16,
  },
} as const;

export const touch = {
  minSize: 48,
  minGap: 8,
  checkboxVisual: 28,
  checkboxChecked: 24,
  stepperVisual: 32,
  iconButton: 36,
  close: 32,
  addButton: 48,
  ctaMinHeight: 48,
  rowMinHeight: 56,
  hitSlop: {
    top: 8,
    right: 8,
    bottom: 8,
    left: 8,
  },
} as const;

export const interaction = {
  disabledOpacity: 0.4,
  pressedOpacity: 0.92,
  pressedScale: 0.98,
  durationFast: 150,
  durationNormal: 200,
  durationSheet: 250,
  toastDuration: 2200,
} as const;

export const motion = {
  fast: 150,
  normal: 200,
  sheet: 250,
  progress: 300,
  skeletonPulse: 1000,
  easingSheet: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

export const zIndex = {
  base: 0,
  header: 10,
  footer: 20,
  autocomplete: 30,
  sheet: 40,
  toast: 50,
  modal: 60,
} as const;

export const iconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  strokeWidth: 2,
} as const;

export const layout = {
  screenMaxWidth: 420,
  contentPadding: spacing[4],
  marketPadding: spacing[3.5],
  cardPadding: spacing[4],
  cardGap: spacing[3],
  sectionGap: spacing[4],
  listBottomInset: spacing[12] + spacing[12],
  marketBottomInset: spacing[16] + spacing[16],
  sheetPadding: spacing[5],
  sheetMaxHeightRatio: 0.88,
  progressHeight: 8,
  progressHeightMarket: 10,
  footerPaddingX: spacing[4],
  footerPaddingTop: spacing[3],
  footerPaddingBottom: spacing[4],
  thumbZoneRatio: 0.33,
} as const;

export const haptics = {
  itemToggle: 'light' as const,
  quantityStep: 'selection' as const,
  quickAdd: 'light' as const,
  purchaseComplete: 'success' as const,
  syncError: 'error' as const,
} as const;

export const tokens = {
  colors,
  typography,
  spacing,
  radii,
  elevation,
  touch,
  interaction,
  motion,
  zIndex,
  iconSize,
  layout,
  haptics,
} as const;

export type Colors = typeof colors;
export type Typography = typeof typography;
export type Spacing = typeof spacing;
export type Radii = typeof radii;
export type Elevation = typeof elevation;
export type Touch = typeof touch;
export type Interaction = typeof interaction;
export type Motion = typeof motion;
export type ZIndex = typeof zIndex;
export type IconSize = typeof iconSize;
export type Layout = typeof layout;
export type Haptics = typeof haptics;
export type Tokens = typeof tokens;
