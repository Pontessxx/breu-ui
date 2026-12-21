import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef } from 'react'
import { expect, fn } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { Popover } from './Popover.tsx'

const onEscape = fn()
const onClickOutside = fn()

function Example({ open }: { open: boolean }) {
  const opener = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={opener}>Opener</Button>
      <Button>Elsewhere</Button>
      <Popover open={open} relative>
        <Popover.Content onEscape={onEscape} onClickOutside={onClickOutside} ignoreClickRefs={[opener]}>
          <Button>Got it</Button>
        </Popover.Content>
      </Popover>
    </>
  )
}

const meta = {
  title: 'Tests/Popover',
  component: Example,
  args: { open: true },
  beforeEach: () => [onEscape, onClickOutside].forEach((mock) => mock.mockClear()),
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const TellsAboutEscape: Story = {
  play: async ({ userEvent }) => {
    await userEvent.keyboard('{Enter}{Escape}')
    await expect(onEscape).toHaveBeenCalledTimes(1)
  },
}

export const TellsAboutClicksOutsideOnly: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Got it' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Opener' }))
    await expect(onClickOutside).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Elsewhere' }))
    await expect(onClickOutside).toHaveBeenCalledTimes(1)
  },
}

export const ClosedItDoesNotListen: Story = {
  args: { open: false },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole('button', { name: 'Got it' })).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Elsewhere' }))
    await userEvent.keyboard('{Escape}')
    await expect(onEscape).not.toHaveBeenCalled()
    await expect(onClickOutside).not.toHaveBeenCalled()
  },
}
