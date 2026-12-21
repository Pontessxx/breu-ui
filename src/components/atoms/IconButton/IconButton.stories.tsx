import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, Check, EllipsisVertical, Flag, Heart, Inbox, Info, Tag, Trash2 } from 'lucide-react'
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
    inCategory('Appearance', 'variant', 'color', 'iconColor', 'size'),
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

/** `color` takes any Breu color. The variant keeps the shape: filled, with a border or with no background. */
export const Colors: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.5rem' }}>
      {(['primary', 'secondary', 'ghost'] as const).map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '0.5rem' }}>
          <IconButton variant={variant} color="accent" icon={Heart} aria-label="Favorite" />
          <IconButton variant={variant} color="success" icon={Check} aria-label="Approve" />
          <IconButton variant={variant} color="info" icon={Info} aria-label="Details" />
          <IconButton variant={variant} color="violet" icon={Tag} aria-label="Tag" />
        </div>
      ))}
    </div>
  ),
}

/** `iconColor` picks the color of the icon, also over a `color` background. */
export const IconColor: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <IconButton variant="secondary" iconColor="success" icon={Check} aria-label="Approve" />
      <IconButton variant="ghost" iconColor="warning" icon={Flag} aria-label="Flag" />
      <IconButton variant="primary" color="accent-subtle" iconColor="accent" icon={Heart} aria-label="Favorite" />
    </div>
  ),
}
