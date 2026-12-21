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
    await expect(await canvas.findByRole('button', { name: 'Copied' })).toBeVisible()
    write.mockRestore()
  },
}

export const SaysWhenItCouldNotCopy: Story = {
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'))
    await userEvent.click(canvas.getByRole('button'))
    await expect(await canvas.findByRole('button', { name: 'Could not copy' })).toBeVisible()
    write.mockRestore()
  },
}
