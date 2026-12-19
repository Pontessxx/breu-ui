import { create } from 'storybook/theming/create'
import { PANTHER_EYES, PANTHER_HEAD } from '../src/components/atoms/Logo/paths.ts'

/** A marca no topo do menu: a pantera e o nome. O olho contrasta com a cabeça, como no `Logo`. */
const brand = (eye: string) =>
  `<span style="display:inline-flex;align-items:center;gap:0.625rem;font-size:1.25rem;font-weight:800;font-stretch:125%;letter-spacing:-0.02em"><svg viewBox="0 0 512 512" width="32" height="32" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${PANTHER_HEAD}"/><path fill="${eye}" d="${PANTHER_EYES}"/></svg>Breu</span>`

// O tema do Storybook só aceita valores diretos, não `var(--...)`. Estes hex são os mesmos
// de `src/styles/tokens/tokens.css` (paleta neutral e teal). Se a paleta mudar, mude aqui também.
const shared = {
  brandUrl: './',
  brandTarget: '_self',
  fontBase: '"Archivo", system-ui, sans-serif',
  fontCode: '"Geist Mono", ui-monospace, Consolas, monospace',
  // O Storybook pede um número, em pixels. É o `--radius-md` (0.25rem) do Breu.
  appBorderRadius: 4,
  inputBorderRadius: 4,
}

export const breuLight = create({
  base: 'light',
  ...shared,
  brandTitle: brand('#4FB8C2'),
  colorPrimary: '#006D77',
  colorSecondary: '#006D77',
  appBg: '#FFFFFF',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appHoverBg: '#F6F6F6',
  appBorderColor: '#E4E4E4',
  textColor: '#0C0C0B',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#666666',
  barBg: '#FFFFFF',
  barTextColor: '#666666',
  barHoverColor: '#006D77',
  barSelectedColor: '#006D77',
  buttonBg: '#F6F6F6',
  buttonBorder: '#E4E4E4',
  booleanBg: '#EDEDED',
  booleanSelectedBg: '#FFFFFF',
  inputBg: '#FFFFFF',
  inputBorder: '#858585',
  inputTextColor: '#0C0C0B',
})

export const breuDark = create({
  base: 'dark',
  ...shared,
  brandTitle: brand('#006D77'),
  colorPrimary: '#4FB8C2',
  colorSecondary: '#4FB8C2',
  appBg: '#0C0C0B',
  appContentBg: '#0C0C0B',
  appPreviewBg: '#0C0C0B',
  appHoverBg: '#161616',
  appBorderColor: '#2B2B2B',
  textColor: '#F6F6F6',
  textInverseColor: '#0C0C0B',
  textMutedColor: '#9B9B9B',
  barBg: '#0C0C0B',
  barTextColor: '#9B9B9B',
  barHoverColor: '#4FB8C2',
  barSelectedColor: '#4FB8C2',
  buttonBg: '#161616',
  buttonBorder: '#2B2B2B',
  booleanBg: '#2B2B2B',
  booleanSelectedBg: '#0C0C0B',
  inputBg: '#161616',
  inputBorder: '#666666',
  inputTextColor: '#F6F6F6',
})
