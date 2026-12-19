import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenTable } from './TokenTable.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Organisms/TokenTable',
  component: TokenTable,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'rows'),
    inCategory('Appearance', 'themes'),
    noControl('rows'),
  ),
} satisfies Meta<typeof TokenTable>

export default meta
type Story = StoryObj<typeof meta>

/** One column per theme, side by side. */
export const Swatches: Story = {
  args: { rows: ['bg', 'bg-subtle', 'accent', 'danger'].map((name) => ({ name: `--color-${name}` })) },
}

/** Tokens that do not change with the theme have a single column. */
export const SingleValue: Story = {
  args: { themes: false, rows: ['neutral-0', 'neutral-950', 'teal-600'].map((name) => ({ name: `--palette-${name}` })) },
}

export const TextSamples: Story = {
  args: { rows: ['text', 'text-secondary', 'text-muted'].map((name) => ({ name: `--color-${name}`, sample: 'text' as const })) },
}
