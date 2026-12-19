import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil } from 'lucide-react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { Tooltip } from './Tooltip.tsx'

const meta = {
  title: 'Tests/Tooltip',
  component: Tooltip,
  args: { text: 'Keeps a copy on this device', children: <Button>Save</Button> },
  decorators: [(Story) => <div style={{ padding: '4rem' }}><Story /></div>],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

// O balão é só visual (`aria-hidden`): quem usa leitor de tela recebe o texto pelo próprio botão.
const bubble = () => screen.queryByRole('tooltip', { hidden: true })
const appears = () => waitFor(() => expect(bubble()).toBeVisible())
const disappears = () => waitFor(() => expect(bubble()).not.toBeInTheDocument())
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const DescribesTheControl: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await expect(button).toHaveAccessibleDescription('Keeps a copy on this device')
    await expect(bubble()).not.toBeInTheDocument()
  },
}

export const NamesAnIconButton: Story = {
  args: { text: 'Edit entry', type: 'label', children: <IconButton icon={Pencil} aria-label="Edit" /> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveAccessibleName('Edit entry')
  },
}

export const HoverShowsAndLeavingHides: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await userEvent.hover(button)
    await appears()
    await expect(bubble()).toHaveTextContent('Keeps a copy on this device')
    await userEvent.unhover(button)
    await disappears()
  },
}

export const KeyboardFocusShowsAndBlurHides: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await appears()
    await userEvent.tab()
    await disappears()
  },
}

export const EscapeHidesAndKeepsFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await appears()
    await userEvent.keyboard('{Escape}')
    await disappears()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
  },
}

/** People who zoom in need to move the pointer over the text to read it. */
export const StaysWhileThePointerIsOverIt: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Save' }))
    await appears()
    await userEvent.hover(bubble()!)
    await wait(250)
    await expect(bubble()).toBeVisible()
    await userEvent.unhover(bubble()!)
    await disappears()
  },
}

export const DelayWaitsForThePointer: Story = {
  args: { delay: 'medium' },
  play: async ({ canvas, userEvent, step }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await step('Passing over it shows nothing', async () => {
      await userEvent.hover(button)
      await wait(100)
      await userEvent.unhover(button)
      await wait(500)
      await expect(bubble()).not.toBeInTheDocument()
    })
    await step('Staying on it does', async () => {
      await userEvent.hover(button)
      await appears()
    })
  },
}

const onMouseEnter = fn()
const onFocus = fn()

/** The tooltip adds its own events to the control, and the ones it already had still run. */
export const KeepsTheEventsOfTheControl: Story = {
  args: { children: <Button onMouseEnter={onMouseEnter} onFocus={onFocus}>Save</Button> },
  play: async ({ canvas, userEvent }) => {
    onMouseEnter.mockClear()
    onFocus.mockClear()
    await userEvent.hover(canvas.getByRole('button', { name: 'Save' }))
    await expect(onMouseEnter).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    await expect(onFocus).toHaveBeenCalledTimes(1)
  },
}

export const ShowsTheShortcut: Story = {
  args: { keybindingHint: ['Control+S', 'F2'] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Save' }))
    await appears()
    await expect([...bubble()!.querySelectorAll('kbd')].map((key) => key.textContent)).toEqual(['Control', 'S', 'F2'])
  },
}
