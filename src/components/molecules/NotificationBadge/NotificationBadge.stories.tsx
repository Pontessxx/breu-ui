import { Bell } from 'lucide-react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '../../atoms/Avatar/Avatar.tsx'
import { Button } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { NotificationBadge } from './NotificationBadge.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const bell = <IconButton icon={Bell} variant="ghost" aria-label="Notifications" />

const meta = {
  title: 'Molecules/NotificationBadge',
  component: NotificationBadge,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'count'),
    inCategory('Appearance', 'dot', 'max', 'size', 'placement', 'animate'),
    inCategory('Accessibility', 'label'),
    noControl('children'),
  ),
  args: { label: 'unread notifications', count: 3, children: bell },
} satisfies Meta<typeof NotificationBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Count: Story = {}
export const Dot: Story = { args: { count: undefined, dot: true, label: 'New activity' } }
export const Max: Story = { args: { count: 120 } }
export const OnAvatar: Story = {
  args: {
    dot: true,
    count: undefined,
    label: 'Online',
    placement: 'bottom-end',
    children: <Avatar name="Ada Lovelace" size="lg" />,
  },
}
function AnimatedDemo() {
  const [count, setCount] = useState(2)
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <NotificationBadge label="unread notifications" count={count} animate>
        {bell}
      </NotificationBadge>
      <Button variant="secondary" onClick={() => setCount(count + 1)}>New message</Button>
      <Button variant="ghost" onClick={() => setCount(0)}>Read all</Button>
    </div>
  )
}

export const Animated: Story = { render: () => <AnimatedDemo /> }

/** The picture of the card in the documentation. */
export const Cover: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', justifyContent: 'center' }}>
      <NotificationBadge label="unread notifications" count={3}>
        {bell}
      </NotificationBadge>
      <NotificationBadge label="New activity" dot>
        <IconButton icon={Bell} variant="ghost" aria-label="Activity" />
      </NotificationBadge>
      <NotificationBadge label="Online" dot placement="bottom-end" size="lg">
        <Avatar name="Ada Lovelace" size="lg" />
      </NotificationBadge>
    </div>
  ),
}
