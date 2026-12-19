import { fullSource } from '../pages/Components/exampleSource.ts'

/** `parameters` que mostram o arquivo do exemplo (importado com `?raw`) como código. Com `open`, ele já aparece aberto. */
export const showFile = (raw: string, open = false) => ({
  controls: { disable: true },
  docs: {
    source: { code: fullSource(raw), language: 'tsx' },
    ...(open && { canvas: { sourceState: 'shown' as const } }),
  },
})
