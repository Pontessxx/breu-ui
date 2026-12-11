import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from './TextField.tsx'

const meta = {
  title: 'Atoms/TextField',
  component: TextField,
  args: { placeholder: 'Email address', 'aria-label': 'Email address' },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'mona@' } }
export const Disabled: Story = { args: { disabled: true } }
