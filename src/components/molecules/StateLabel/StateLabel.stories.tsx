import type { Meta, StoryObj } from '@storybook/react-vite'
import { StateLabel } from './StateLabel.tsx'

const meta = { title: 'Molecules/StateLabel', component: StateLabel } satisfies Meta<typeof StateLabel>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { state: 'info' } }
export const Success: Story = { args: { state: 'success' } }
export const Warning: Story = { args: { state: 'warning' } }
export const Danger: Story = { args: { state: 'danger' } }
