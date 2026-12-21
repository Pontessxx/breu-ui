import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { NotificationBadge } from './NotificationBadge.tsx'

function Example({ start }: { start: number }) {
  const [count, setCount] = useState(start)
  return (
    <>
      <NotificationBadge count={count} label="unread notifications" animate>
        <Button>Inbox</Button>
      </NotificationBadge>
      <Button onClick={() => setCount(count + 1)}>Add</Button>
      <Button onClick={() => setCount(0)}>Read all</Button>
    </>
  )
}

const meta = { title: 'Tests/NotificationBadge', component: Example, args: { start: 98 } } satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const CountsAnnouncesAndDisappears: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const status = canvas.getByRole('status')
    const badge = () => canvasElement.querySelector('.notification-badge__badge')
    const pop = () => canvasElement.querySelector('.notification-badge__value--pop')
    await expect(status).toHaveTextContent('98 unread notifications')
    // O que já estava lá quando a tela abriu não se mexe.
    await expect(badge()).not.toHaveClass('notification-badge__badge--animate')
    await expect(pop()).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('99 unread notifications')
    await expect(pop()).not.toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(status).toHaveTextContent('99+ unread notifications')
    await userEvent.click(canvas.getByRole('button', { name: 'Read all' }))
    await expect(status).toBeEmptyDOMElement()
    await expect(badge()).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
    await expect(badge()).toHaveClass('notification-badge__badge--animate')
  },
}

export const ADotSaysTheSentence: Story = {
  render: () => (
    <NotificationBadge dot label="New activity">
      <Button>Inbox</Button>
    </NotificationBadge>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('New activity')
  },
}
