import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil } from 'lucide-react'
import type { FormEvent } from 'react'
import { expect, fn } from 'storybook/test'
import { IconButton } from '../IconButton/IconButton.tsx'
import { Button } from './Button.tsx'

const onClick = fn()
const onSubmit = fn((event: FormEvent) => event.preventDefault())

const meta = {
  title: 'Tests/Button',
  beforeEach: () => {
    onClick.mockClear()
    onSubmit.mockClear()
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ClicksRun: Story = {
  render: () => (
    <>
      <Button onClick={onClick}>Save</Button>
      <IconButton icon={Pencil} aria-label="Edit" onClick={onClick} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    await expect(onClick).toHaveBeenCalledTimes(2)
  },
}

const ignoresEverything: Story['play'] = async ({ canvas, userEvent }) => {
  const button = canvas.getByRole('button')
  await expect(button).toHaveAttribute('aria-busy', 'true')
  button.focus()
  await expect(button).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  button.click()
  await expect(onClick).not.toHaveBeenCalled()
  await expect(onSubmit).not.toHaveBeenCalled()
}

export const LoadingIgnoresClicksAndDoesNotSubmit: Story = {
  render: () => (
    <form aria-label="Entry" onSubmit={onSubmit}>
      <Button type="submit" loading onClick={onClick}>Save</Button>
    </form>
  ),
  play: ignoresEverything,
}

export const LoadingIconIgnoresClicksAndDoesNotSubmit: Story = {
  render: () => (
    <form aria-label="Entry" onSubmit={onSubmit}>
      <IconButton type="submit" loading icon={Pencil} aria-label="Edit" onClick={onClick} />
    </form>
  ),
  play: ignoresEverything,
}
