import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormControl } from '../../molecules/FormControl/FormControl.tsx'
import { Textarea } from './Textarea.tsx'
import { argTypes, disabledArgType, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'placeholder'),
    inCategory('Accessibility', 'aria-label'),
    inCategory('Appearance', 'resize', 'minHeight', 'maxHeight'),
    inCategory('Behavior', 'autoSize', 'characterLimit'),
    inCategory('State', 'validationStatus'),
    disabledArgType,
  ),
  args: { placeholder: 'Tell us a little bit about yourself', 'aria-label': 'Bio' },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { 'aria-invalid': true } }
export const Success: Story = { args: { validationStatus: 'success', defaultValue: 'Front-end developer.' } }
export const Disabled: Story = { args: { disabled: true } }
export const NoResize: Story = { args: { resize: 'none' } }
export const Rows: Story = { args: { rows: 6 } }
export const MinAndMaxHeight: Story = { args: { minHeight: '6rem', maxHeight: '10rem', defaultValue: 'Line\n'.repeat(12) } }
export const AutoSize: Story = { args: { autoSize: true, maxHeight: '10rem', rows: 1, placeholder: 'Type and the box grows' } }
export const CharacterLimit: Story = { args: { characterLimit: 40, defaultValue: 'A short bio for the profile page' } }
export const OverLimit: Story = { args: { characterLimit: 20, defaultValue: 'This text is longer than the limit' } }

export const InFormControl: Story = {
  args: { 'aria-label': undefined, placeholder: undefined },
  render: (args) => (
    <FormControl required>
      <FormControl.Label>Bio</FormControl.Label>
      <Textarea {...args} />
      <FormControl.Caption>Tell people what you work on.</FormControl.Caption>
    </FormControl>
  ),
}
