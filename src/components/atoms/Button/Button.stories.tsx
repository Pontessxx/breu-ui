import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus, Trash2 } from 'lucide-react'
import { argTypes, disabledArgType, iconProps, inCategory } from '../../../stories/argTypes.ts'
import { Button } from './Button.tsx'

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'leadingVisual', 'trailingVisual'),
    iconProps('leadingVisual', 'trailingVisual'),
    inCategory('Appearance', 'variant', 'size', 'block'),
    inCategory('State', 'loading', 'loadingAnnouncement', 'inactive'),
    disabledArgType,
  ),
  args: { children: 'Save job', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Skip' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Delete job', leadingVisual: Trash2 } }
export const WithLeadingVisual: Story = { args: { leadingVisual: Plus, children: 'New job' } }
export const WithTrailingVisual: Story = { args: { trailingVisual: ArrowRight, children: 'Continue' } }
export const Block: Story = { args: { block: true } }
export const Loading: Story = { args: { loading: true, loadingAnnouncement: 'Saving job' } }
export const Inactive: Story = { args: { inactive: true } }
export const Disabled: Story = { args: { disabled: true } }

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
      <Button {...args} size="xl">Extra large</Button>
    </div>
  ),
}
