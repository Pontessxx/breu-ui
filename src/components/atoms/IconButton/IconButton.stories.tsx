import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, EllipsisVertical, Heart, Inbox, Trash2 } from 'lucide-react'
import { IconButton } from './IconButton.tsx'
import { argTypes, disabledArgType, iconProps, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'icon'),
    inCategory('Accessibility', 'aria-label'),
    iconProps('icon'),
    inCategory('Appearance', 'variant', 'size'),
    inCategory('State', 'loading', 'inactive'),
    disabledArgType,
  ),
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

/** The group in the card picture at /components. */
export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <IconButton icon={Bell} aria-label="Notifications" />
      <IconButton icon={Inbox} aria-label="Inbox" />
      <IconButton icon={EllipsisVertical} aria-label="More options" />
    </div>
  ),
}
