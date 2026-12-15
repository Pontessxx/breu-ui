import type { Meta, StoryObj } from '@storybook/react-vite'
import { Palette } from 'lucide-react'
import { FieldGroup } from '../../molecules/FieldGroup/FieldGroup.tsx'
import { Radio } from './Radio.tsx'

const meta = { title: 'Atoms/Radio', component: Radio, args: { children: 'Design', name: 'discipline' } } satisfies Meta<typeof Radio>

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
    <FieldGroup legend="Primary discipline">
      <Radio name="group-discipline" defaultChecked>Design</Radio>
      <Radio name="group-discipline">Engineering</Radio>
      <Radio name="group-discipline">Product</Radio>
    </FieldGroup>
  ),
}
