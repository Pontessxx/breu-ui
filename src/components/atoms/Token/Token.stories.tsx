import type { Meta, StoryObj } from '@storybook/react-vite'
import { Token } from './Token.tsx'

const meta = {
  title: 'Atoms/Token',
  component: Token,
  tags: ['autodocs'],
  args: { children: 'main' },
} satisfies Meta<typeof Token>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Removable: Story = { args: { onRemove: () => {} } }

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <Token size="sm" onRemove={() => {}}>small</Token>
      <Token size="md" onRemove={() => {}}>medium</Token>
      <Token size="lg" onRemove={() => {}}>large</Token>
      <Token size="xl" onRemove={() => {}}>extra large</Token>
    </div>
  ),
}
