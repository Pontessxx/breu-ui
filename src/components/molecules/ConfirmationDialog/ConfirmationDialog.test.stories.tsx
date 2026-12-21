import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { ConfirmationDialog, type ConfirmationDialogProps } from './ConfirmationDialog.tsx'
import { useConfirm } from './useConfirm.tsx'

/** Um diálogo que abre pelo botão e fecha de verdade. O `onClose` do teste recebe o gesto. */
function Example({ onClose, ...props }: ConfirmationDialogProps) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      {open && (
        <ConfirmationDialog
          {...props}
          onClose={(gesture) => {
            onClose(gesture)
            setOpen(false)
          }}
        />
      )}
    </>
  )
}

const meta = {
  title: 'Tests/ConfirmationDialog',
  component: ConfirmationDialog,
  args: { title: 'Delete account?', children: 'All your transactions will be erased.', onClose: fn() },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof ConfirmationDialog>

export default meta
type Story = StoryObj<typeof meta>

const dialog = () => screen.findByRole('alertdialog')

export const IsAnAlertDialogNamedByTheTitle: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await expect(await dialog()).toHaveAccessibleName('Delete account?')
    await waitFor(() => expect(screen.getByText('All your transactions will be erased.')).toBeVisible())
  },
}

export const HasDefaultButtonTexts: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await waitFor(() => expect(screen.getByRole('button', { name: 'OK' })).toBeVisible())
    await expect(screen.getByRole('button', { name: 'Cancel' })).toBeVisible()
  },
}

export const UsesTheTextsItIsGiven: Story = {
  args: { confirmButtonContent: 'Delete account', cancelButtonContent: 'Keep account' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Delete account' })).toBeVisible())
    await expect(screen.getByRole('button', { name: 'Keep account' })).toBeVisible()
  },
}

export const FocusStartsOnTheConfirmButton: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await waitFor(() => expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus())
  },
}

export const DangerFocusStartsOnCancel: Story = {
  args: { confirmButtonType: 'danger', confirmButtonContent: 'Delete account' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    // Enter sem pensar não apaga nada.
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
  },
}

export const FocusCanBeOverridden: Story = {
  args: { confirmButtonType: 'danger', overrideButtonFocus: 'confirm', confirmButtonContent: 'Delete account' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Delete account' })).toHaveFocus())
  },
}

export const ConfirmingReportsConfirm: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await userEvent.click(screen.getByRole('button', { name: 'OK' }))
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('confirm')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  },
}

export const CancelingReportsCancel: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('cancel')
  },
}

export const EscapeReportsEscape: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await dialog()
    await userEvent.keyboard('{Escape}')
    await expect(args.onClose).toHaveBeenCalledTimes(1)
    await expect(args.onClose).toHaveBeenCalledWith('escape')
  },
}

/** `useConfirm`: pergunta e espera a resposta, sem estado de aberto para guardar. */
function Asker() {
  const confirm = useConfirm()
  const [answer, setAnswer] = useState('none')
  return (
    <>
      <Button
        onClick={async () =>
          setAnswer(String(await confirm({ title: 'Archive job?', content: 'You can restore it later.', confirmButtonContent: 'Archive job' })))
        }
      >
        Archive
      </Button>
      <p role="status">Answer: {answer}</p>
    </>
  )
}

export const UseConfirmResolvesTrueOnConfirm: Story = {
  render: () => <Asker />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Archive' }))
    await expect(await dialog()).toHaveAccessibleName('Archive job?')
    await userEvent.click(screen.getByRole('button', { name: 'Archive job' }))
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Answer: true'))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  },
}

export const UseConfirmResolvesFalseOnCancel: Story = {
  render: () => <Asker />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Archive' }))
    await dialog()
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Answer: false'))
  },
}

export const UseConfirmResolvesFalseOnEscape: Story = {
  render: () => <Asker />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Archive' }))
    await dialog()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Answer: false'))
  },
}

export const UseConfirmReturnsFocusToTheButton: Story = {
  render: () => <Asker />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Archive' })
    await userEvent.click(trigger)
    await dialog()
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
