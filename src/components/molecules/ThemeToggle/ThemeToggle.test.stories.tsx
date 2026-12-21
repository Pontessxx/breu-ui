import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { ThemeToggle } from './ThemeToggle.tsx'

const KEY = 'breu-theme'

const meta = {
  title: 'Tests/ThemeToggle',
  component: ThemeToggle,
  // O botão guarda a escolha de verdade: devolve o que havia antes.
  beforeEach: () => {
    const saved = localStorage.getItem(KEY)
    return () => (saved === null ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, saved))
  },
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const ChangesTheThemeAndBack: Story = {
  play: async ({ canvas, userEvent }) => {
    const root = document.documentElement
    const before = root.dataset.theme
    const other = before === 'dark' ? 'light' : 'dark'
    const settled = () => waitFor(() => expect(root).not.toHaveClass('theme-switching'), { timeout: 3000 })
    await userEvent.click(canvas.getByRole('button', { name: `Switch to ${other} theme` }))
    await waitFor(() => expect(root.dataset.theme).toBe(other))
    await expect(localStorage.getItem(KEY)).toBe(other)
    await settled()
    await userEvent.click(await canvas.findByRole('button', { name: `Switch to ${before} theme` }))
    await waitFor(() => expect(root.dataset.theme).toBe(before))
    await settled()
  },
}
