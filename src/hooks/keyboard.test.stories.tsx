import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { TextInput } from '../components/atoms/TextInput/TextInput.tsx'
import { useKeyboardShortcut, type KeyboardShortcutOptions } from './useKeyboardShortcut.ts'
import { useOnEscapePress } from './useOnEscapePress.ts'

const meta = { title: 'Tests/Hooks/Keyboard' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const MOD = /Mac/i.test(navigator.userAgent) ? 'Meta' : 'Control'

/** Conta quantas vezes o atalho valeu. */
function Shortcut({ keys, ...options }: KeyboardShortcutOptions & { keys: string }) {
  const [count, setCount] = useState(0)
  useKeyboardShortcut(keys, () => setCount((current) => current + 1), options)
  return (
    <>
      <output>{count}</output>
      <TextInput aria-label="Field" />
    </>
  )
}

/** Aperta uma tecla com o evento cru, para os casos que o teclado simulado não produz. Diz se o navegador seguiria com ela. */
const press = (init: KeyboardEventInit) =>
  document.body.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }))

/** Espera o React redesenhar: o evento cru não espera por ele, e a conta lida cedo demais passaria sempre. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

export const ShortcutRuns: Story = {
  render: () => <Shortcut keys="g" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('g')
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
    await userEvent.keyboard('gh')
    await expect(canvas.getByRole('status')).toHaveTextContent('2')
  },
}

export const ShortcutWithoutModifierWaitsWhileTyping: Story = {
  render: () => <Shortcut keys="g" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), 'great')
    await expect(canvas.getByRole('textbox')).toHaveValue('great')
    await expect(canvas.getByRole('status')).toHaveTextContent('0')
  },
}

export const ShortcutCanWorkWhileTyping: Story = {
  render: () => <Shortcut keys="g" allowInInput preventDefault={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), 'g')
    await expect(canvas.getByRole('textbox')).toHaveValue('g')
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
  },
}

export const ShortcutWithModWorksWhileTyping: Story = {
  render: () => <Shortcut keys="mod+k" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('textbox'))
    await userEvent.keyboard(`{${MOD}>}k{/${MOD}}`)
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
    // Sem o modificador é só a letra.
    await userEvent.keyboard('k')
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
  },
}

export const ShortcutNeedsTheExactModifiers: Story = {
  render: () => <Shortcut keys="shift+g" />,
  play: async ({ canvas }) => {
    press({ key: 'g' })
    press({ key: 'G', shiftKey: true, altKey: true })
    press({ key: 'G', shiftKey: true, ctrlKey: true })
    press({ key: 'G', shiftKey: true, metaKey: true })
    await settle()
    await expect(canvas.getByRole('status')).toHaveTextContent('0')
    press({ key: 'G', shiftKey: true })
    await settle()
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
  },
}

export const ShortcutOfASymbolDoesNotCountShift: Story = {
  render: () => <Shortcut keys="?" />,
  play: async ({ canvas }) => {
    press({ key: '?', shiftKey: true })
    await settle()
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
  },
}

export const ShortcutIgnoresAHeldKeyAndIme: Story = {
  render: () => <Shortcut keys="g" />,
  play: async ({ canvas }) => {
    press({ key: 'g', repeat: true })
    press({ key: 'g', isComposing: true })
    press({ key: 'g' })
    await settle()
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
  },
}

export const ShortcutStopsTheBrowserByDefault: Story = {
  render: () => <Shortcut keys="g" />,
  play: async () => {
    await expect(press({ key: 'g' })).toBe(false)
    await expect(press({ key: 'h' })).toBe(true)
  },
}

export const ShortcutCanLetTheBrowserGoOn: Story = {
  render: () => <Shortcut keys="g" preventDefault={false} />,
  play: async () => {
    await expect(press({ key: 'g' })).toBe(true)
  },
}

export const ShortcutCanBeTurnedOff: Story = {
  render: () => <Shortcut keys="g" enabled={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('g')
    await expect(canvas.getByRole('status')).toHaveTextContent('0')
  },
}

function Escape({ enabled }: { enabled?: boolean }) {
  const [count, setCount] = useState(0)
  useOnEscapePress(() => setCount((current) => current + 1), enabled)
  return (
    <>
      <output>{count}</output>
      <div onKeyDown={(event) => event.preventDefault()}>
        <TextInput aria-label="Handles its own Esc" />
      </div>
    </>
  )
}

export const EscapeRuns: Story = {
  render: () => <Escape />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('{Enter}{Escape}')
    await expect(canvas.getByRole('status')).toHaveTextContent('1')
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByRole('status')).toHaveTextContent('2')
  },
}

export const EscapeAlreadyHandledIsIgnored: Story = {
  render: () => <Escape />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('textbox'))
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByRole('status')).toHaveTextContent('0')
  },
}

export const EscapeCanBeTurnedOff: Story = {
  render: () => <Escape enabled={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByRole('status')).toHaveTextContent('0')
  },
}
