import type { Meta, StoryObj } from '@storybook/react-vite'
import { Palette } from 'lucide-react'
import { RadioGroup } from '../../molecules/RadioGroup/RadioGroup.tsx'
import { argTypes, disabledArgType, iconProps, inCategory } from '../../../stories/argTypes.ts'
import { Radio } from './Radio.tsx'

const meta = {
  title: 'Atoms/Radio',
  component: Radio,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'caption', 'leadingVisual'),
    iconProps('leadingVisual'),
    inCategory('Behavior', 'name'),
    disabledArgType,
  ),
  args: { children: 'Design', name: 'discipline' },
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }
export const WithCaption: Story = { args: { caption: 'Layouts, components and prototypes.' } }
export const WithLeadingVisual: Story = { args: { leadingVisual: Palette } }

export const InGroup: Story = {
  render: () => (
    <RadioGroup name="group-discipline">
      <RadioGroup.Label>Primary discipline</RadioGroup.Label>
      <Radio defaultChecked>Design</Radio>
      <Radio>Engineering</Radio>
      <Radio>Product</Radio>
    </RadioGroup>
  ),
}
