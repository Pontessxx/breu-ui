import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { CheckboxGroup } from './CheckboxGroup.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'required', 'disabled'),
    inCategory('Behavior', 'id', 'onChange'),
    inCategory('Accessibility', 'aria-labelledby'),
    noControl('onChange', 'children'),
  ),
  args: { children: null },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxGroup>

export default meta
type Story = StoryObj<typeof meta>

const options = (
  <>
    <Checkbox value="one">Choice one</Checkbox>
    <Checkbox value="two" defaultChecked>Choice two</Checkbox>
    <Checkbox value="three">Choice three</Checkbox>
  </>
)

export const Default: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
      {options}
    </CheckboxGroup>
  ),
}

export const WithCaption: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
      <CheckboxGroup.Caption>Caption about the choices</CheckboxGroup.Caption>
      {options}
    </CheckboxGroup>
  ),
}

export const WithValidation: Story = {
  render: (args) => (
    <CheckboxGroup {...args}>
      <CheckboxGroup.Label>Choices</CheckboxGroup.Label>
      {options}
      <CheckboxGroup.Validation variant="danger">Choose at least one option.</CheckboxGroup.Validation>
    </CheckboxGroup>
  ),
}

export const Required: Story = { ...Default, args: { required: true } }
export const Disabled: Story = { ...Default, args: { disabled: true } }
