import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import { SplitPageLayout, type PaneWidth } from './SplitPageLayout.tsx'

type ExampleProps = { width?: PaneWidth; frame: string; paneLast: boolean; keep: boolean; onResizeEnd: (width: number) => void }

/** Um painel de 20rem num quadro largo. Com `keep`, quem usa guarda a largura e a devolve. */
function Example({ width = 'md', frame, paneLast, keep, onResizeEnd }: ExampleProps) {
  const [stored, setStored] = useState<PaneWidth>(width)
  const pane = (
    <SplitPageLayout.Pane
      aria-label="Filters"
      resizable
      width={stored}
      onResizeEnd={(next) => {
        onResizeEnd(next)
        if (keep) setStored(next)
      }}
    >
      Filters
    </SplitPageLayout.Pane>
  )
  const content = <SplitPageLayout.Content>Content</SplitPageLayout.Content>
  return (
    <div style={{ width: frame }}>
      <SplitPageLayout>
        {paneLast ? content : pane}
        {paneLast ? pane : content}
      </SplitPageLayout>
    </div>
  )
}

const meta = {
  title: 'Tests/SplitPageLayout',
  component: Example,
  args: { frame: '64rem', paneLast: false, keep: false, onResizeEnd: fn() },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

const REM = 16

export const TheHandleSaysTheWidth: Story = {
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('separator', { name: 'Resize pane' })
    await expect(handle).toHaveAttribute('aria-valuenow', '20')
    await expect(handle).toHaveAttribute('aria-valuetext', '20 rem')
    await expect(canvas.getByRole('complementary', { name: 'Filters' }).getBoundingClientRect().width).toBeCloseTo(20 * REM, 0)
  },
}

export const ArrowsResizeThePane: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const handle = canvas.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(args.onResizeEnd).toHaveBeenLastCalledWith(21)
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(args.onResizeEnd).toHaveBeenLastCalledWith(19)
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}')
    await expect(handle).toHaveAttribute('aria-valuenow', '24')
    await userEvent.keyboard('a')
    await expect(args.onResizeEnd).toHaveBeenCalledTimes(4)
  },
}

export const HomeEndAndEnter: Story = {
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{Home}')
    await expect(handle).toHaveAttribute('aria-valuenow', '12')
    await userEvent.keyboard('{ArrowLeft}')
    await expect(handle).toHaveAttribute('aria-valuenow', '12')
    await userEvent.keyboard('{End}')
    await expect(handle).toHaveAttribute('aria-valuenow', '40')
    await userEvent.keyboard('{Enter}')
    await expect(handle).toHaveAttribute('aria-valuenow', '20')
  },
}

export const TheContentKeepsItsSpace: Story = {
  args: { frame: '40rem' },
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('separator').focus()
    await userEvent.keyboard('{End}')
    // 40rem do quadro menos os 16rem do conteúdo.
    await expect(canvas.getByRole('separator')).toHaveAttribute('aria-valuenow', '24')
  },
}

export const OnTheRightTheArrowsFollowTheEdge: Story = {
  args: { paneLast: true },
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('separator').focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('separator')).toHaveAttribute('aria-valuenow', '21')
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(canvas.getByRole('separator')).toHaveAttribute('aria-valuenow', '19')
  },
}

export const DraggingResizesAndReportsOnce: Story = {
  play: async ({ args, canvas }) => {
    const handle = canvas.getByRole('separator')
    const left = canvas.getByRole('complementary').getBoundingClientRect().left
    await fireEvent.pointerDown(handle, { button: 0, buttons: 1 })
    await waitFor(() => expect(document.body.style.userSelect).toBe('none'))
    await fireEvent.pointerMove(document, { clientX: left + 26 * REM, buttons: 1 })
    await expect(handle).toHaveAttribute('aria-valuenow', '26')
    await fireEvent.pointerMove(document, { clientX: left + 30 * REM, buttons: 1 })
    await expect(args.onResizeEnd).not.toHaveBeenCalled()
    await fireEvent.pointerUp(document)
    await expect(args.onResizeEnd).toHaveBeenCalledTimes(1)
    await expect(args.onResizeEnd).toHaveBeenCalledWith(30)
    // Depois de soltar, o ponteiro não mexe mais na largura, e a página volta a poder ser selecionada.
    await waitFor(() => expect(document.body.style.userSelect).not.toBe('none'))
    await fireEvent.pointerMove(document, { clientX: left + 14 * REM })
    await expect(handle).toHaveAttribute('aria-valuenow', '30')
  },
}

export const AnotherMouseButtonDoesNotDrag: Story = {
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('separator')
    await fireEvent.pointerDown(handle, { button: 2 })
    await fireEvent.pointerMove(document, { clientX: 600 })
    await expect(handle).toHaveAttribute('aria-valuenow', '20')
  },
}

export const DoubleClickRestoresEvenWhenYouStoreTheWidth: Story = {
  args: { keep: true },
  play: async ({ args, canvas, userEvent }) => {
    const handle = canvas.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}')
    await expect(handle).toHaveAttribute('aria-valuenow', '25')
    await userEvent.dblClick(handle)
    await expect(args.onResizeEnd).toHaveBeenLastCalledWith(20)
    await expect(handle).toHaveAttribute('aria-valuenow', '20')
  },
}

/** Released outside the window, or the window lost focus mid-drag: the next move with no button down ends the drag. */
export const ADragEndsWhenTheButtonIsNoLongerDown: Story = {
  play: async ({ args, canvas }) => {
    const handle = canvas.getByRole('separator')
    const left = canvas.getByRole('complementary').getBoundingClientRect().left
    await fireEvent.pointerDown(handle, { button: 0, buttons: 1 })
    await waitFor(() => expect(document.body.style.userSelect).toBe('none'))
    await fireEvent.pointerMove(document, { clientX: left + 26 * REM, buttons: 1 })
    await expect(handle).toHaveAttribute('aria-valuenow', '26')
    // O botão foi solto fora da janela: o pointerup nunca chegou.
    await fireEvent.pointerMove(document, { clientX: left + 14 * REM, buttons: 0 })
    await expect(handle).toHaveAttribute('aria-valuenow', '26')
    await expect(args.onResizeEnd).toHaveBeenCalledTimes(1)
    await expect(args.onResizeEnd).toHaveBeenCalledWith(26)
    await waitFor(() => expect(document.body.style.userSelect).not.toBe('none'))
  },
}

export const ADragEndsWhenTheWindowLosesFocus: Story = {
  play: async ({ args, canvas }) => {
    const handle = canvas.getByRole('separator')
    const left = canvas.getByRole('complementary').getBoundingClientRect().left
    await fireEvent.pointerDown(handle, { button: 0, buttons: 1 })
    await waitFor(() => expect(document.body.style.userSelect).toBe('none'))
    await fireEvent.pointerMove(document, { clientX: left + 26 * REM, buttons: 1 })
    window.dispatchEvent(new Event('blur'))
    await expect(args.onResizeEnd).toHaveBeenCalledWith(26)
    await waitFor(() => expect(document.body.style.userSelect).not.toBe('none'))
  },
}
