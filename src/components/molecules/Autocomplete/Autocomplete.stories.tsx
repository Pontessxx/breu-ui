import type { Meta, StoryObj } from '@storybook/react-vite'
import { Autocomplete } from './Autocomplete.tsx'

const meta = {
  title: 'Molecules/Autocomplete',
  component: Autocomplete,
  args: { 'aria-label': 'Branch', options: ['autocomplete-tests', 'a11y-improvements', 'main', 'release'] },
  decorators: [(Story) => <div style={{ maxWidth: '20rem', minHeight: '12rem' }}><Story /></div>],
} satisfies Meta<typeof Autocomplete>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Aceita um valor novo: digite algo que não existe e aparece "Add …". */
export const OpenEnded: Story = { args: { openEnded: true, defaultValue: 'my-new-branch' } }
