import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { isReachable } from '../../../stories/layers.ts'
import { Button } from '../../atoms/Button/Button.tsx'
import { Select } from '../../atoms/Select/Select.tsx'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from '../ActionMenu/ActionMenu.tsx'
import { Dialog, type DialogProps } from './Dialog.tsx'

/** Um diálogo que abre pelo botão. O `onClose` do teste recebe o gesto, e o diálogo fecha de verdade. */
function Example({ onClose, children, ...props }: DialogProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      {open && (
        <Dialog
          {...props}
          onClose={(gesture) => {
            onClose(gesture)
            setOpen(false)
          }}
        >
          <Dialog.Header>
            <Dialog.Title>Edit budget</Dialog.Title>
            <Dialog.Subtitle>Changes apply from next month</Dialog.Subtitle>
          </Dialog.Header>
          <Dialog.Body>{children ?? <TextInput aria-label="Amount" />}</Dialog.Body>
          <Dialog.Footer>
            <Button variant="primary">Save</Button>
          </Dialog.Footer>
        </Dialog>
      )}
    </>
  )
}

const meta = {
  title: 'Tests/Dialog',
  component: Dialog,
  args: { onClose: fn(), children: undefined },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

const dialog = () => screen.getByRole('dialog')
const backdrop = () => dialog().parentElement as HTMLElement

export const IsNamedAndDescribed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await expect(dialog()).toHaveAccessibleName('Edit budget')
    await expect(dialog()).toHaveAccessibleDescription('Changes apply from next month')
    await expect(dialog()).toHaveAttribute('aria-modal', 'true')
  },
}

export const EscapeClosesAndReturnsFocus: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' })
    await userEvent.click(trigger)
    await expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('escape')
    await expect(trigger).toHaveFocus()
  },
}

export const CloseButtonCloses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' })
    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('close-button')
    await expect(trigger).toHaveFocus()
  },
}

export const FocusStaysInside: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    const close = screen.getByRole('button', { name: 'Close' })
    const save = screen.getByRole('button', { name: 'Save' })
    await expect(close).toHaveFocus()
    await userEvent.tab()
    await expect(screen.getByRole('textbox', { name: 'Amount' })).toHaveFocus()
    await userEvent.tab()
    await expect(save).toHaveFocus()
    await userEvent.tab()
    await expect(close).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(save).toHaveFocus()
  },
}

export const PageBehindIsInert: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' })
    await userEvent.click(trigger)
    await expect(trigger.closest('[inert]')).not.toBeNull()
    await expect(dialog().closest('[inert]')).toBeNull()
    await expect(document.body).toHaveStyle({ overflow: 'hidden' })
    await userEvent.keyboard('{Escape}')
    await expect(trigger.closest('[inert]')).toBeNull()
    await expect(document.body).not.toHaveStyle({ overflow: 'hidden' })
  },
}

export const BackdropClickCloses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await userEvent.click(backdrop())
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('backdrop')
  },
}

export const BackdropClickCanBeTurnedOff: Story = {
  args: { closeOnBackdropClick: false },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await userEvent.click(backdrop())
    await waitFor(() => expect(dialog()).toBeVisible())
    await expect(args.onClose).not.toHaveBeenCalled()
  },
}

/** Selecting text and releasing the mouse outside must not lose what was typed. */
export const DraggingOutDoesNotClose: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: screen.getByRole('textbox', { name: 'Amount' }) },
      { target: backdrop() },
      { keys: '[/MouseLeft]', target: backdrop() },
    ])
    await waitFor(() => expect(dialog()).toBeVisible())
    await expect(args.onClose).not.toHaveBeenCalled()
  },
}

export const ScrollingBodyIsReachable: Story = {
  args: {
    height: 'sm',
    children: Array.from({ length: 30 }, (_, index) => <p key={index}>Entry {index + 1}</p>),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    const body = await screen.findByRole('region', { name: 'Edit budget' })
    await userEvent.tab()
    await expect(body).toHaveFocus()
  },
}

/** Esc closes one layer at a time: first the list, then the dialog. */
export const EscapeClosesTheListFirst: Story = {
  args: {
    children: (
      <>
        <Select aria-label="Category" defaultValue="food">
          <Select.Option value="food">Food</Select.Option>
          <Select.Option value="housing">Housing</Select.Option>
        </Select>
        <ActionMenu>
          <ActionMenu.Button>More</ActionMenu.Button>
          <ActionMenu.Overlay>
            <ActionList.Item>Duplicate</ActionList.Item>
          </ActionMenu.Overlay>
        </ActionMenu>
      </>
    ),
  },
  play: async ({ canvas, userEvent, step }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await step('Select', async () => {
      const select = screen.getByRole('combobox', { name: 'Category' })
      await userEvent.click(select)
      await expect(select).toHaveAttribute('aria-expanded', 'true')
      await userEvent.keyboard('{Escape}')
      await expect(select).toHaveAttribute('aria-expanded', 'false')
      await waitFor(() => expect(dialog()).toBeVisible())
    })
    await step('ActionMenu', async () => {
      const more = screen.getByRole('button', { name: 'More' })
      await userEvent.click(more)
      await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus())
      await userEvent.keyboard('{Escape}')
      await expect(more).toHaveFocus()
      await waitFor(() => expect(dialog()).toBeVisible())
    })
    await step('Dialog', async () => {
      await userEvent.keyboard('{Escape}')
      await expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  },
}

/** Lists inside the dialog are used with the mouse and the keyboard as they are on the page: the dialog stays open. */
export const ListsInsideWorkLikeOnThePage: Story = {
  args: {
    children: (
      <>
        <Select aria-label="Category" defaultValue="food">
          <Select.Option value="food">Food</Select.Option>
          <Select.Option value="housing">Housing</Select.Option>
        </Select>
        <ActionMenu>
          <ActionMenu.Button>More</ActionMenu.Button>
          <ActionMenu.Overlay>
            <ActionList.Item>Duplicate</ActionList.Item>
          </ActionMenu.Overlay>
        </ActionMenu>
        <TextInput aria-label="Note" />
      </>
    ),
  },
  play: async ({ args, canvas, userEvent, step }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await step('A click chooses an option', async () => {
      const select = screen.getByRole('combobox', { name: 'Category' })
      await userEvent.click(select)
      const housing = await screen.findByRole('option', { name: 'Housing' })
      await waitFor(() => expect(isReachable(housing)).toBe(true))
      await userEvent.click(housing)
      await expect(select).toHaveTextContent('Housing')
      await expect(select).toHaveFocus()
    })
    await step('Tab leaves a menu for what comes after its button', async () => {
      await userEvent.click(screen.getByRole('button', { name: 'More' }))
      await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus())
      await userEvent.tab()
      await expect(screen.getByRole('textbox', { name: 'Note' })).toHaveFocus()
      await expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
    await expect(dialog()).toBeVisible()
    await expect(args.onClose).not.toHaveBeenCalled()
  },
}

/** Content that arrives after the dialog opens, like a list that loads, makes the body scroll. */
function LoadsMore() {
  const [entries, setEntries] = useState(2)
  return (
    <>
      <Button onClick={() => setEntries(40)}>Load more</Button>
      {Array.from({ length: entries }, (_, index) => (
        <p key={index}>Entry {index + 1}</p>
      ))}
    </>
  )
}

export const BodyThatGrowsLaterBecomesReachable: Story = {
  args: { height: 'sm', children: <LoadsMore /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))
    await screen.findByRole('dialog')
    // Pouco conteúdo: não rola, então não é parada do Tab.
    await expect(screen.queryByRole('region', { name: 'Edit budget' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Load more' }))
    const body = await screen.findByRole('region', { name: 'Edit budget' })
    await expect(body).toHaveAttribute('tabindex', '0')
  },
}
