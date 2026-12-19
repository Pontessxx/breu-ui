import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './Spinner.tsx'
import { argTypes, choices, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'size'),
    inCategory('Behavior', 'delay'),
    inCategory('Accessibility', 'srText'),
    choices('delay', 'short', 'long'),
  ),
  args: { size: 'md', srText: 'Loading' },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Delayed: Story = { args: { delay: 'long' } }
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', justifyContent: 'center' }}>
      <Spinner size="lg" />
      <Spinner size="md" />
      <Spinner size="sm" />
    </div>
  ),
}
