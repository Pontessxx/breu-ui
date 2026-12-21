import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { CodeExample } from './CodeExample.tsx'

const meta = {
  title: 'Tests/CodeExample',
  component: CodeExample,
  args: {
    name: 'SaveButton',
    imports: ["import { Button } from './Button.tsx'"],
    code: '<Button>Save entry</Button>',
    children: <Button>Save entry</Button>,
  },
} satisfies Meta<typeof CodeExample>

export default meta
type Story = StoryObj<typeof meta>

const codeOf = (root: HTMLElement) => root.querySelector('pre')?.textContent?.trimEnd()

const FULL = `import { Button } from './Button.tsx'

export default function SaveButton() {
  return (
    <Button>Save entry</Button>
  )
}`

export const ShowsTheFullFileAndCopiesWhatIsShown: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await expect(codeOf(canvasElement)).toBe('<Button>Save entry</Button>')
    await userEvent.click(canvas.getByRole('button', { name: 'Show full code' }))
    await expect(codeOf(canvasElement)).toBe(FULL)
    await userEvent.click(canvas.getByRole('button', { name: 'Copy' }))
    await expect(write).toHaveBeenCalledWith(FULL)
    await expect(await canvas.findByRole('button', { name: 'Copied' })).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('Code copied')
    await userEvent.click(canvas.getByRole('button', { name: 'Hide full code' }))
    await expect(codeOf(canvasElement)).toBe('<Button>Save entry</Button>')
    write.mockRestore()
  },
}

export const SeveralElementsGetAFragmentAndSetupGoesInside: Story = {
  args: { setup: 'const [open, setOpen] = useState(false)', code: '<Button>Save</Button>\n<Button>Cancel</Button>' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(codeOf(canvasElement)).toMatch(/^const \[open/)
    await userEvent.click(canvas.getByRole('button', { name: 'Show full code' }))
    await expect(codeOf(canvasElement)).toContain(`SaveButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button>Save</Button>
      <Button>Cancel</Button>
    </>
  )`)
  },
}

export const SaysWhenItCouldNotCopy: Story = {
  play: async ({ canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'))
    await userEvent.click(canvas.getByRole('button', { name: 'Copy' }))
    await expect(await canvas.findByRole('button', { name: 'Could not copy' })).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('Could not copy the code')
    write.mockRestore()
  },
}
