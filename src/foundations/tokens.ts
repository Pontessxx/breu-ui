import type { TextStyleName } from '../components/molecules/TextSample/TextSample.tsx'
import type { TokenRow } from '../components/organisms/TokenTable/TokenTable.tsx'

// As listas de tokens que o site e o Storybook mostram. Uma lista só, para as duas documentações não se separarem.

const color = (names: string[], sample?: TokenRow['sample']): TokenRow[] =>
  names.map((name) => ({ name: `--color-${name}`, sample }))

/** As cores semânticas, por papel. */
export const semanticGroups = [
  { id: 'backgrounds', title: 'Backgrounds', rows: color(['bg', 'bg-subtle', 'bg-raised', 'bg-hover', 'bg-press']) },
  { id: 'text', title: 'Text', rows: color(['text', 'text-secondary', 'text-muted', 'text-disabled'], 'text') },
  { id: 'borders', title: 'Borders', rows: color(['border', 'border-control', 'track']) },
  { id: 'primary', title: 'Primary action', rows: color(['primary', 'primary-hover', 'primary-press', 'on-primary']) },
  { id: 'accent', title: 'Accent', rows: color(['accent', 'accent-hover', 'accent-subtle', 'on-accent']) },
  {
    id: 'feedback',
    title: 'Feedback',
    rows: color([
      'success', 'success-hover', 'success-subtle', 'warning', 'warning-subtle',
      'danger', 'danger-hover', 'danger-press', 'danger-subtle', 'on-danger', 'info', 'info-subtle',
      'violet', 'violet-subtle',
    ]),
  },
  {
    id: 'charts',
    title: 'Charts',
    rows: color([
      'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6',
      'chart-income', 'chart-expense', 'chart-other', 'chart-grid', 'chart-axis',
    ]),
  },
  { id: 'overlay', title: 'Overlay', rows: color(['scrim']) },
]

/** Os estilos de texto, do maior para o menor. */
export const textStyles: { id: TextStyleName; title: string; use: string }[] = [
  { id: 'display', title: 'Display', use: 'Page covers and big numbers. Fluid, from 2.5rem to 4.5rem.' },
  { id: 'h1', title: 'Heading 1', use: 'The title of a page. Fluid, from 2rem to 2.75rem.' },
  { id: 'h2', title: 'Heading 2', use: 'Section titles. Fluid, from 1.5rem to 1.75rem.' },
  { id: 'h3', title: 'Heading 3', use: 'Titles inside cards and panels.' },
  { id: 'body-lg', title: 'Body large', use: 'Introductions and lead text.' },
  { id: 'body', title: 'Body', use: 'Default text, tables and fields.' },
  { id: 'body-sm', title: 'Body small', use: 'Captions and notes.' },
  { id: 'label', title: 'Label', use: 'Short uppercase labels, never for sentences.' },
]
