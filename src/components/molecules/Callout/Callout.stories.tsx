import type { Meta, StoryObj } from '@storybook/react-vite'
import { Callout } from './Callout.tsx'

const meta = {
  title: 'Molecules/Callout',
  component: Callout,
  tags: ['autodocs'],
  args: { children: 'This page only shows colors in the active theme.' },
  decorators: [(Story) => <div style={{ maxWidth: '40rem' }}><Story /></div>],
} satisfies Meta<typeof Callout>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Success: Story = { args: { variant: 'success', title: 'Saved', children: 'Your changes are live.' } }
export const Warning: Story = { args: { variant: 'warning', title: 'Almost at the limit', children: 'Food is at 82%.' } }
export const Danger: Story = { args: { variant: 'danger', title: 'Overdue bill', children: 'The bill was due yesterday.' } }
