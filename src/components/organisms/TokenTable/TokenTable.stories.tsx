import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenTable } from './TokenTable.tsx'

const meta = { title: 'Organisms/TokenTable', component: TokenTable, tags: ['autodocs'] } satisfies Meta<typeof TokenTable>

export default meta
type Story = StoryObj<typeof meta>

/** Uma coluna por tema, lado a lado. */
export const Swatches: Story = {
  args: { rows: ['bg', 'bg-subtle', 'accent', 'danger'].map((name) => ({ name: `--color-${name}` })) },
}

/** Tokens que não mudam com o tema têm uma coluna só. */
export const SingleValue: Story = {
  args: { themes: false, rows: ['neutral-0', 'neutral-950', 'teal-600'].map((name) => ({ name: `--palette-${name}` })) },
}

export const TextSamples: Story = {
  args: { rows: ['text', 'text-secondary', 'text-muted'].map((name) => ({ name: `--color-${name}`, sample: 'text' as const })) },
}
