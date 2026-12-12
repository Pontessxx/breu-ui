import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heart, Trash2 } from 'lucide-react'
import { IconButton } from './IconButton.tsx'

const meta = {
  title: 'Atoms/IconButton',
  component: IconButton,
  args: { icon: Heart, 'aria-label': 'Favorite' },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Danger: Story = { args: { variant: 'danger', icon: Trash2, 'aria-label': 'Delete job' } }
export const Small: Story = { args: { size: 'sm' } }
export const Loading: Story = { args: { loading: true } }
export const Inactive: Story = { args: { inactive: true } }
