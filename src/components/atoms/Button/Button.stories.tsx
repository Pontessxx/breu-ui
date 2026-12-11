import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from './Button.tsx'

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save job', variant: 'primary', size: 'md' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Skip' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Delete job', icon: Trash2 } }
export const WithIcon: Story = { args: { icon: Plus, children: 'New job' } }
export const IconOnly: Story = { args: { variant: 'ghost', icon: Trash2, iconOnly: true, children: 'Delete job' } }
export const Loading: Story = { args: { loading: true, loadingText: 'Saving…' } }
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
