import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { Radio } from '../../atoms/Radio/Radio.tsx'
import { FieldGroup } from './FieldGroup.tsx'

const meta = { title: 'Molecules/FieldGroup', component: FieldGroup } satisfies Meta<typeof FieldGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Radios: Story = {
  args: {
    legend: 'Primary discipline',
    children: (
      <>
        <Radio name="discipline" defaultChecked>Design</Radio>
        <Radio name="discipline">Engineering</Radio>
        <Radio name="discipline">Product</Radio>
      </>
    ),
  },
}
export const Checkboxes: Story = {
  args: {
    legend: 'Include',
    children: (
      <>
        <Checkbox defaultChecked>Releases</Checkbox>
        <Checkbox defaultChecked>Packages</Checkbox>
        <Checkbox>Environments</Checkbox>
      </>
    ),
  },
}
