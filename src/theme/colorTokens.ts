// Os nomes de todas as cores semânticas do Breu, sem o `--color-`. Um teste confere esta lista com o tokens.css,
// para nenhum nome faltar nem sobrar.
export const colorTokens = [
  'bg', 'bg-subtle', 'bg-raised', 'bg-hover', 'bg-press',
  'text', 'text-secondary', 'text-muted', 'text-disabled',
  'border', 'border-control', 'track',
  'primary', 'primary-hover', 'primary-press', 'on-primary',
  'accent', 'accent-hover', 'accent-subtle', 'on-accent',
  'success', 'success-hover', 'success-subtle',
  'warning', 'warning-subtle',
  'danger', 'danger-hover', 'danger-press', 'danger-subtle', 'on-danger',
  'info', 'info-subtle',
  'violet', 'violet-subtle',
  'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6',
  'chart-income', 'chart-expense', 'chart-other', 'chart-grid', 'chart-axis',
  'scrim',
] as const

/** Any semantic color of Breu, by its name without `--color-`, such as `success` or `chart-1`. */
export type ColorToken = (typeof colorTokens)[number]

// As cores que têm par de texto pronto (`on-…`). As outras usam o fundo da página, que contrasta com quase todas.
const onColors: Partial<Record<ColorToken, ColorToken>> = { primary: 'on-primary', accent: 'on-accent', danger: 'on-danger' }

/**
 * A cor do texto sobre um fundo `color`. Um fundo `-subtle` leva a cor base dele por cima (`info-subtle` → `info`),
 * como os tokens foram desenhados. Os outros levam o par `on-…` quando existe, senão o fundo da página.
 */
export const onColorFor = (color: ColorToken): ColorToken => {
  const base = color.endsWith('-subtle') ? color.slice(0, -'-subtle'.length) : null
  if (base && (colorTokens as readonly string[]).includes(base)) return base as ColorToken
  return onColors[color] ?? 'bg'
}
