import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleSwitch } from './ToggleSwitch.tsx'
import { argTypes, inCategory, textProps } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/ToggleSwitch',
  component: ToggleSwitch,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'caption', 'labelOn', 'labelOff'),
    inCategory('Appearance', 'size', 'statusLabel'),
    textProps('children', 'caption'),
  ),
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
