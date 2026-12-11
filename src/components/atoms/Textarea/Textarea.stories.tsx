import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from './Textarea.tsx'

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  args: { placeholder: 'Tell us a little bit about yourself', 'aria-label': 'Bio' },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { 'aria-invalid': true } }
