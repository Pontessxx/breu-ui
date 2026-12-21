import type { Meta, StoryObj } from '@storybook/react-vite'
import { CounterLabel } from './CounterLabel.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/CounterLabel',
  component: CounterLabel,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'variant', 'color', 'textColor'),
  ),
  args: { children: 12 },
} satisfies Meta<typeof CounterLabel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Primary: Story = { args: { variant: 'primary' } }

/** `color` takes any Breu color for the background. `textColor` picks the color of the number. */
export const Colors: Story = {
  render: () => (
    <p style={{ display: 'flex', gap: '1.5rem' }}>
      <span>
        Failed <CounterLabel color="danger">2</CounterLabel>
      </span>
      <span>
        Paid <CounterLabel color="success-subtle" textColor="success">18</CounterLabel>
      </span>
      <span>
        Scheduled <CounterLabel color="info-subtle" textColor="info">4</CounterLabel>
      </span>
    </p>
  ),
}
export const InContext: Story = {
  render: () => (
    <p style={{ display: 'flex', gap: '1.5rem' }}>
      <span>
        All <CounterLabel variant="primary">24</CounterLabel>
      </span>
      <span>
        Applied <CounterLabel>12</CounterLabel>
      </span>
      <span>
        Interviews <CounterLabel>5</CounterLabel>
      </span>
    </p>
  ),
}
