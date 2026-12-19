import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio } from '../../atoms/Radio/Radio.tsx'
import { RadioGroup } from './RadioGroup.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'required', 'disabled'),
    inCategory('Behavior', 'id', 'name', 'onChange'),
    inCategory('Accessibility', 'aria-labelledby'),
    noControl('onChange', 'children'),
  ),
  args: { name: 'choices', children: null },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

const options = (
  <>
    <Radio value="one">Choice one</Radio>
    <Radio value="two" defaultChecked>Choice two</Radio>
    <Radio value="three">Choice three</Radio>
  </>
)

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroup.Label>Choices</RadioGroup.Label>
      {options}
    </RadioGroup>
  ),
}

export const WithCaption: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroup.Label>Choices</RadioGroup.Label>
      <RadioGroup.Caption>This is a caption</RadioGroup.Caption>
      {options}
    </RadioGroup>
  ),
}

export const WithValidation: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroup.Label>Choices</RadioGroup.Label>
      {options}
      <RadioGroup.Validation variant="danger">Choose one option.</RadioGroup.Validation>
    </RadioGroup>
  ),
}

export const Required: Story = { ...Default, args: { required: true } }
export const Disabled: Story = { ...Default, args: { disabled: true } }
