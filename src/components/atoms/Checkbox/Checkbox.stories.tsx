import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from 'lucide-react'
import { useState } from 'react'
import { CheckboxGroup } from '../../molecules/CheckboxGroup/CheckboxGroup.tsx'
import { argTypes, disabledArgType, iconProps, inCategory } from '../../../stories/argTypes.ts'
import { Checkbox } from './Checkbox.tsx'

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'caption', 'leadingVisual'),
    iconProps('leadingVisual'),
    inCategory('State', 'indeterminate', 'validationStatus'),
    disabledArgType,
  ),
  args: { children: 'Recurring' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }
export const WithCaption: Story = { args: { caption: 'Repeats every month until you cancel.' } }
export const WithLeadingVisual: Story = { args: { children: 'Category', leadingVisual: Tag } }
export const Indeterminate: Story = { args: { indeterminate: true, children: 'Select all' } }

function SelectAll() {
  const [items, setItems] = useState([true, false, false])
  const count = items.filter(Boolean).length
  return (
    <div style={{ display: 'grid', gap: '0.5rem' }}>
      <Checkbox
        checked={count === items.length}
        indeterminate={count > 0 && count < items.length}
        onChange={(event) => setItems(items.map(() => event.target.checked))}
      >
        Select all
      </Checkbox>
      {items.map((on, index) => (
        <div key={index} style={{ paddingInlineStart: '1.5rem' }}>
          <Checkbox checked={on} onChange={() => setItems(items.map((value, i) => (i === index ? !value : value)))}>
            {`Choice ${index + 1}`}
          </Checkbox>
        </div>
      ))}
    </div>
  )
}

export const SelectAllExample: Story = { render: () => <SelectAll /> }

export const InGroup: Story = {
  render: () => (
    <CheckboxGroup>
      <CheckboxGroup.Label>Include</CheckboxGroup.Label>
      <Checkbox defaultChecked>Releases</Checkbox>
      <Checkbox defaultChecked>Packages</Checkbox>
      <Checkbox>Environments</Checkbox>
    </CheckboxGroup>
  ),
}
