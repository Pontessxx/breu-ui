import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps } from 'react'
import { expect, fn } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { TextInputWithTokens } from './TextInputWithTokens.tsx'

/** Guarda a lista de verdade. O `onTokenRemove` do teste recebe o id. */
function Example({ tokens, onTokenRemove, ...props }: ComponentProps<typeof TextInputWithTokens>) {
  const [list, setList] = useState(tokens)
  return (
    <>
      <TextInputWithTokens
        {...props}
        tokens={list}
        onTokenRemove={(id) => {
          onTokenRemove(id)
          setList(list.filter((token) => token.id !== id))
        }}
      />
      <Button>Elsewhere</Button>
    </>
  )
}

const meta = {
  title: 'Tests/TextInputWithTokens',
  component: TextInputWithTokens,
  args: {
    'aria-label': 'Categories',
    tokens: [
      { id: 1, text: 'Housing' },
      { id: 2, text: 'Food' },
      { id: 3, text: 'Health' },
    ],
    onTokenRemove: fn(),
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof TextInputWithTokens>

export default meta
type Story = StoryObj<typeof meta>

export const ListsTheValuesAndSaysHowManyThereAre: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list', { name: 'Selected values' })).toBeVisible()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(/^3 selected\. Press Left Arrow/)
  },
}

export const TheButtonRemovesAndFocusGoesToTheField: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Food' }))
    await expect(args.onTokenRemove).toHaveBeenCalledTimes(1)
    await expect(args.onTokenRemove).toHaveBeenCalledWith(2)
    await expect(canvas.queryByText('Food')).not.toBeInTheDocument()
    await expect(canvas.getByRole('textbox')).toHaveFocus()
  },
}

export const BackspaceInTheEmptyFieldRemovesTheLast: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('textbox'))
    await userEvent.keyboard('{Backspace}')
    await expect(args.onTokenRemove).toHaveBeenCalledWith(3)
    // Com texto, ela apaga o texto.
    await userEvent.keyboard('ab{Backspace}')
    await expect(canvas.getByRole('textbox')).toHaveValue('a')
    await expect(args.onTokenRemove).toHaveBeenCalledTimes(1)
  },
}

export const ArrowsMoveBetweenTheFieldAndTheTokens: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('textbox'))
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Remove Health' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Remove Housing' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Remove Housing' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
    await expect(canvas.getByRole('textbox')).toHaveFocus()
  },
}

export const DeleteRemovesTheFocusedToken: Story = {
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Remove Housing' }).focus()
    await userEvent.keyboard('{Delete}')
    await expect(args.onTokenRemove).toHaveBeenCalledTimes(1)
    await expect(args.onTokenRemove).toHaveBeenCalledWith(1)
    await expect(canvas.getByRole('textbox')).toHaveFocus()
  },
}

export const WithoutRemoveButtonsTheListIsReadOnly: Story = {
  args: { hideTokenRemoveButtons: true },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('button', { name: /^Remove/ })).not.toBeInTheDocument()
    await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription('3 selected.')
    await userEvent.click(canvas.getByRole('textbox'))
    await userEvent.keyboard('{Backspace}')
    await expect(args.onTokenRemove).not.toHaveBeenCalled()
  },
}

export const HidesSomeUntilItHasFocus: Story = {
  args: { visibleTokenCount: 1 },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('+2')).toBeVisible()
    await expect(canvas.queryByText('Health')).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole('textbox'))
    await expect(canvas.getByText('Health')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Elsewhere' }))
    await expect(canvas.getByText('+2')).toBeVisible()
  },
}

export const AnErrorIsAnnounced: Story = {
  args: { validationStatus: 'error' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  },
}
