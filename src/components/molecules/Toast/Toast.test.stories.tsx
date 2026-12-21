import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { Toast } from './Toast.tsx'
import { ToastProvider } from './ToastProvider.tsx'
import { useToast } from './useToast.ts'

/** Botões que mostram o toast pedido. O que o teste muda é o toast, não o botão. */
function Controls({ make, update }: { make: () => ReactElement; update?: () => ReactElement }) {
  const toast = useToast()
  return (
    <>
      <Button onClick={() => void (window.__lastToast = toast.show(make()))}>Show</Button>
      {update && <Button onClick={() => toast.update(window.__lastToast!, update())}>Update</Button>}
      <Button onClick={() => toast.dismiss()}>Dismiss all</Button>
    </>
  )
}

declare global {
  interface Window {
    __lastToast?: string
    __onUndo?: () => void
  }
}

const saved = () => (
  <Toast variant="success">
    <Toast.Title>Changes saved</Toast.Title>
  </Toast>
)

const meta = {
  title: 'Tests/Toast',
  component: Toast,
  args: { children: null },
  // `parameters.toastLimit` muda quantos toasts aparecem na pilha. Só há um provider, e uma região de notificações.
  decorators: [(Story, context) => <ToastProvider limit={context.parameters.toastLimit}><Story /></ToastProvider>],
  render: () => <Controls make={saved} />,
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

const toasts = () => screen.queryAllByRole('group', { name: /./ })
const gone = () => waitFor(() => expect(toasts()).toHaveLength(0), { timeout: 2000 })

export const AppearsInTheNotificationsRegion: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    const region = screen.getByRole('region', { name: 'Notifications' })
    await waitFor(() => expect(screen.getByRole('group', { name: 'Changes saved' })).toBeVisible())
    await expect(region).toContainElement(screen.getByRole('group', { name: 'Changes saved' }))
  },
}

export const IsAnnouncedPolitely: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    const polite = document.querySelector('[aria-live="polite"]') as HTMLElement
    await waitFor(() => expect(polite).toHaveTextContent('Changes saved'))
  },
}

export const CriticalIsAnnouncedUrgently: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast variant="critical">
          <Toast.Title>Payment failed</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    const urgent = document.querySelector('[aria-live="assertive"]') as HTMLElement
    await waitFor(() => expect(urgent).toHaveTextContent('Payment failed'))
  },
}

export const DismissButtonClosesIt: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Dismiss notification' }))
    await gone()
  },
}

export const EscapeClosesTheFocusedToast: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    const dismiss = await screen.findByRole('button', { name: 'Dismiss notification' })
    dismiss.focus()
    await userEvent.keyboard('{Escape}')
    await gone()
  },
}

export const ClosesByItselfAfterTheDuration: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast duration={300}>
          <Toast.Title>Copied</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await waitFor(() => expect(screen.getByRole('group', { name: 'Copied' })).toBeVisible())
    await gone()
  },
}

export const CriticalNeverClosesByItself: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast variant="critical" duration={200}>
          <Toast.Title>Payment failed</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await screen.findByRole('group', { name: 'Payment failed' })
    await new Promise((resolve) => setTimeout(resolve, 700))
    await expect(screen.getByRole('group', { name: 'Payment failed' })).toBeVisible()
  },
}

export const ZeroDurationStaysUntilClosed: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast duration={0}>
          <Toast.Title>Stays</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await screen.findByRole('group', { name: 'Stays' })
    await new Promise((resolve) => setTimeout(resolve, 600))
    await expect(screen.getByRole('group', { name: 'Stays' })).toBeVisible()
  },
}

export const ActionRunsAndClosesIt: Story = {
  render: () => {
    const onUndo = fn()
    window.__onUndo = onUndo
    return (
      <Controls
        make={() => (
          <Toast>
            <Toast.Title>Job archived</Toast.Title>
            <Toast.Action onClick={onUndo}>Undo</Toast.Action>
          </Toast>
        )}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    // Com uma ação, ela toma o lugar do botão de fechar.
    await expect(screen.queryByRole('button', { name: 'Dismiss notification' })).not.toBeInTheDocument()
    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await expect(window.__onUndo).toHaveBeenCalledTimes(1)
    await gone()
  },
}

export const ActionCanKeepTheToast: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast>
          <Toast.Title>Job archived</Toast.Title>
          <Toast.Action onClick={(event) => event.preventDefault()}>Undo</Toast.Action>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await new Promise((resolve) => setTimeout(resolve, 500))
    await expect(screen.getByRole('group', { name: 'Job archived' })).toBeVisible()
  },
}

export const ProgressShowsAProgressBar: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast variant="loading" progress={40}>
          <Toast.Title>Uploading</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    const bar = await screen.findByRole('progressbar')
    await expect(bar).toHaveAttribute('aria-valuenow', '40')
    await expect(bar).toHaveAccessibleName('Uploading')
  },
}

export const UpdateChangesTheTextInPlace: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast variant="loading">
          <Toast.Title>Uploading</Toast.Title>
        </Toast>
      )}
      update={() => (
        <Toast variant="success">
          <Toast.Title>Upload complete</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await screen.findByRole('group', { name: 'Uploading' })
    await userEvent.click(canvas.getByRole('button', { name: 'Update' }))
    await waitFor(() => expect(screen.getByRole('group', { name: 'Upload complete' })).toBeVisible())
    await expect(toasts()).toHaveLength(1)
  },
}

export const DismissAllClosesEveryToast: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await waitFor(() => expect(toasts()).toHaveLength(2))
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss all' }))
    await gone()
  },
}

export const OlderToastsWaitBeyondTheLimit: Story = {
  parameters: { toastLimit: 2 },
  render: () => (
    <Controls
      make={() => (
        <Toast duration={0}>
          <Toast.Title>Message</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    for (let i = 0; i < 3; i++) await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await waitFor(() => expect(document.querySelectorAll('[data-toast]')).toHaveLength(3))
    // O mais antigo espera atrás, com o tempo parado.
    await expect(document.querySelectorAll('[data-waiting]')).toHaveLength(1)
  },
}

export const F8MovesFocusToTheNotifications: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await screen.findByRole('group', { name: 'Changes saved' })
    await userEvent.keyboard('{F8}')
    await expect(screen.getByRole('region', { name: 'Notifications' })).toHaveFocus()
  },
}

export const FocusReturnsAfterDismissing: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Show' })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('button', { name: 'Dismiss notification' }))
    await gone()
    await expect(trigger).toHaveFocus()
  },
}

export const KeepsTheTimeWhileTheTabIsHidden: Story = {
  render: () => (
    <Controls
      make={() => (
        <Toast duration={400}>
          <Toast.Title>Waiting</Toast.Title>
        </Toast>
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show' }))
    await screen.findByRole('group', { name: 'Waiting' })
    // Com a aba escondida o tempo para; ao voltar, o toast ainda está lá.
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
    document.dispatchEvent(new Event('visibilitychange'))
    await new Promise((resolve) => setTimeout(resolve, 800))
    await expect(screen.getByRole('group', { name: 'Waiting' })).toBeVisible()
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false })
    document.dispatchEvent(new Event('visibilitychange'))
    await gone()
  },
}
