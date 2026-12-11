import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineMessage } from './InlineMessage.tsx'

const meta = { title: 'Molecules/InlineMessage', component: InlineMessage } satisfies Meta<typeof InlineMessage>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { children: 'Only you can see this note.' } }
export const Success: Story = { args: { variant: 'success', children: 'Application created.' } }
export const Warning: Story = { args: { variant: 'warning', children: 'This changes data that is already published.' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Enter a valid email, like name@example.com.' } }
