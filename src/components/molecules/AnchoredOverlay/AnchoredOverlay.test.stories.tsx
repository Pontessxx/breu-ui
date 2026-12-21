import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactNode } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { Select } from '../../atoms/Select/Select.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'
import { Autocomplete } from '../Autocomplete/Autocomplete.tsx'
import { AnchoredOverlay } from './AnchoredOverlay.tsx'

const onOpen = fn()
const onClose = fn()

function Example({ children = <Button>Apply</Button> }: { children?: ReactNode }) {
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
        {children}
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

/** Lists opened from inside the surface belong to it: choosing in them is not a click outside. */
export const ListsInsideBelongToTheSurface: Story = {
  render: () => (
    <Example>
      <Select aria-label="Category" defaultValue="food">
        <Select.Option value="food">Food</Select.Option>
        <Select.Option value="health">Health</Select.Option>
      </Select>
      <ActionMenu>
        <ActionMenu.Button>More</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Item>Duplicate</ActionList.Item>
        </ActionMenu.Overlay>
      </ActionMenu>
      <Autocomplete>
        <Autocomplete.Input aria-label="Payee" />
        <Autocomplete.Overlay>
          <Autocomplete.Menu aria-label="Payees" items={[{ id: 'market', text: 'Market' }]} selectedItemIds={[]} />
        </Autocomplete.Overlay>
      </Autocomplete>
    </Example>
  ),
  play: async ({ canvas, userEvent, step }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Filter' }))
    await opened()
    await step('Select', async () => {
      const select = screen.getByRole('combobox', { name: 'Category' })
      await userEvent.click(select)
      await userEvent.click(await screen.findByRole('option', { name: 'Health' }))
      await expect(select).toHaveTextContent('Health')
      await opened()
    })
    await step('ActionMenu', async () => {
      const more = screen.getByRole('button', { name: 'More' })
      await userEvent.click(more)
      await userEvent.click(await screen.findByRole('menuitem', { name: 'Duplicate' }))
      await expect(more).toHaveFocus()
      await opened()
    })
    await step('Autocomplete', async () => {
      const payee = screen.getByRole('combobox', { name: 'Payee' })
      await userEvent.type(payee, 'ma')
      await userEvent.click(await screen.findByRole('option', { name: 'Market' }))
      await expect(payee).toHaveValue('Market')
      await opened()
    })
    await expect(onClose).not.toHaveBeenCalled()
  },
}
