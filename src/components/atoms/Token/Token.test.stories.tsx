import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Token } from './Token.tsx'

const meta = {
  title: 'Tests/Token',
  component: Token,
  args: { text: 'Housing', onRemove: fn() },
} satisfies Meta<typeof Token>

export default meta
type Story = StoryObj<typeof meta>

export const TheButtonRemoves: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Housing' }))
    await expect(args.onRemove).toHaveBeenCalledTimes(1)
  },
}

export const BackspaceAndDeleteRemoveAnInteractiveToken: Story = {
  args: { as: 'button' },
  play: async ({ args, canvas, userEvent }) => {
    // O × é só para o mouse: o Tab para uma vez, no próprio token, que diz como se remove.
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: /Housing.*press backspace or delete to remove/ })).toHaveFocus()
    await userEvent.keyboard('{Backspace}{Delete}a')
    await expect(args.onRemove).toHaveBeenCalledTimes(2)
  },
}

export const HiddenButtonStillRemovesWithTheKeyboard: Story = {
  args: { as: 'button', hideRemoveButton: true },
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('button').focus()
    await userEvent.keyboard('{Delete}')
    await expect(args.onRemove).toHaveBeenCalledTimes(1)
  },
}

export const DisabledCannotBeRemoved: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
  },
}

export const SelectedLinkIsTheCurrentOne: Story = {
  args: { as: 'a', href: '#housing', isSelected: true, onRemove: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Housing' })).toHaveAttribute('aria-current', 'true')
  },
}

export const DisabledLinkGoesNowhere: Story = {
  args: { as: 'a', href: '#housing', disabled: true, onRemove: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link')).not.toBeInTheDocument()
  },
}
