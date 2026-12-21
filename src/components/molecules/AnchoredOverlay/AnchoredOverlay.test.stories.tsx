import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { AnchoredOverlay } from './AnchoredOverlay.tsx'

const onOpen = fn()
const onClose = fn()

function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ display: 'flex', gap: '20rem' }}>
      <AnchoredOverlay
        open={open}
        onOpen={(gesture) => {
          onOpen(gesture)
          setOpen(true)
        }}
        onClose={(gesture) => {
          onClose(gesture)
          setOpen(false)
        }}
        aria-label="Filters"
        renderAnchor={(anchor) => <Button {...anchor}>Filter</Button>}
      >
        <Button>Apply</Button>
      </AnchoredOverlay>
      <Button>Elsewhere</Button>
    </div>
  )
}

const meta = {
  title: 'Tests/AnchoredOverlay',
  beforeEach: () => [onOpen, onClose].forEach((mock) => mock.mockClear()),
  render: () => <Example />,
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const opened = () => waitFor(() => expect(screen.getByRole('dialog', { name: 'Filters' })).toBeVisible())
const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

export const TheAnchorOpensAndCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const anchor = canvas.getByRole('button', { name: 'Filter' })
    await userEvent.click(anchor)
    await opened()
    await expect(onOpen).toHaveBeenLastCalledWith('anchor-click')
    await expect(anchor).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(anchor)
    await closed()
    await expect(onClose).toHaveBeenCalledTimes(1)
    await expect(onClose).toHaveBeenCalledWith('anchor-click')
    await expect(anchor).toHaveAttribute('aria-expanded', 'false')
  },
}

export const DownArrowOpensAndEscapeCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const anchor = canvas.getByRole('button', { name: 'Filter' })
    anchor.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(onOpen).not.toHaveBeenCalled()
    await userEvent.keyboard('{ArrowDown}')
    await opened()
    await expect(onOpen).toHaveBeenCalledWith('anchor-key-press')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await closed()
    await expect(onClose).toHaveBeenCalledWith('escape')
    await waitFor(() => expect(anchor).toHaveFocus())
  },
}

export const AClickOutsideCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Filter' }))
    await opened()
    await userEvent.click(screen.getByRole('button', { name: 'Apply' }))
    await expect(onClose).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Elsewhere' }))
    await closed()
    await expect(onClose).toHaveBeenCalledWith('click-outside')
  },
}
