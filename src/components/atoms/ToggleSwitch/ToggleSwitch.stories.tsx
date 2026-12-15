import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleSwitch } from './ToggleSwitch.tsx'

const meta = {
  title: 'Atoms/ToggleSwitch',
  component: ToggleSwitch,
  tags: ['autodocs'],
  args: { children: 'Interview reminders' },
} satisfies Meta<typeof ToggleSwitch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}
export const On: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledOn: Story = { args: { disabled: true, defaultChecked: true } }
export const Small: Story = { args: { size: 'sm', defaultChecked: true } }
export const WithCaption: Story = { args: { caption: 'We email you a day before each interview.' } }
export const WithStatusLabel: Story = { args: { statusLabel: true, defaultChecked: true } }
export const CustomStatusLabels: Story = { args: { children: 'Show images', statusLabel: true, labelOn: 'Show', labelOff: 'Hide' } }
