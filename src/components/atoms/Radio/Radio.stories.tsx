import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from './Radio.tsx'

const meta = { title: 'Atoms/Radio', component: Radio, args: { children: 'Design', name: 'discipline' } } satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
