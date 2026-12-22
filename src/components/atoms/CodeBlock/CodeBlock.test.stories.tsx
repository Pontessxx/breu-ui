import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn } from 'storybook/test'
import { CodeBlock } from './CodeBlock.tsx'

const meta = { title: 'Tests/CodeBlock', component: CodeBlock } satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

const code = 'const total = items.reduce((sum, item) => sum + item.amount, 0)\nconsole.log(total)'

/** The name of the copy button does not carry the whole code, which would be long to hear. */
export const TheCopyButtonNamesTheBlockNotTheCode: Story = {
  args: { children: code, title: 'total.ts' },
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await userEvent.click(canvas.getByRole('button', { name: 'Copy total.ts code' }))
    await expect(write).toHaveBeenCalledWith(code)
    await expect(await canvas.findByRole('status')).toHaveTextContent('Copied')
    write.mockRestore()
  },
}

export const WithoutATitleItIsJustCode: Story = {
  args: { children: code },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Copy code' })).toBeVisible()
  },
}

/** A line break at the start and the end is not part of the code. */
export const TheEdgeLineBreaksAreNotCopied: Story = {
  args: { children: `\n${code}\n` },
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await userEvent.click(canvas.getByRole('button', { name: 'Copy code' }))
    await expect(write).toHaveBeenCalledWith(code)
    write.mockRestore()
  },
}
