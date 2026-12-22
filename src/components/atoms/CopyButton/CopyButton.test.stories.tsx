import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn } from 'storybook/test'
import { CopyButton } from './CopyButton.tsx'

const meta = { title: 'Tests/CopyButton', component: CopyButton, args: { value: 'BR-2026' } } satisfies Meta<typeof CopyButton>

export default meta
type Story = StoryObj<typeof meta>

export const CopiesAndSaysSo: Story = {
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await userEvent.click(canvas.getByRole('button', { name: 'Copy BR-2026' }))
    await expect(write).toHaveBeenCalledWith('BR-2026')
    await expect(await canvas.findByRole('status')).toHaveTextContent('Copied')
    // O nome do botão não muda: o resultado vem da região de status.
    await expect(canvas.getByRole('button', { name: 'Copy BR-2026' })).toBeVisible()
    write.mockRestore()
  },
}

export const SaysWhenItCouldNotCopy: Story = {
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'))
    await userEvent.click(canvas.getByRole('button'))
    await expect(await canvas.findByRole('status')).toHaveTextContent('Could not copy')
    await expect(canvas.getByRole('button', { name: 'Copy BR-2026' })).toBeVisible()
    write.mockRestore()
  },
}

/** A long value would make a long name: `label` says what is copied instead. */
export const LabelNamesWhatIsCopied: Story = {
  args: { value: 'a very long text that nobody wants to hear in the name of a button', label: 'the note' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Copy the note' })).toBeVisible()
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement()
  },
}
