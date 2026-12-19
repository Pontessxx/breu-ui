import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '../../atoms/Select/Select.tsx'
import { TextInput } from '../../atoms/TextInput/TextInput.tsx'
import { Textarea } from '../../atoms/Textarea/Textarea.tsx'
import { FormControl } from './FormControl.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/FormControl',
  component: FormControl,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'width'),
    inCategory('State', 'required', 'disabled'),
    inCategory('Behavior', 'id'),
    noControl('children'),
  ),
  args: { children: null },
} satisfies Meta<typeof FormControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <FormControl {...args}>
      <FormControl.Label>Project name</FormControl.Label>
      <TextInput />
    </FormControl>
  ),
}

export const Required: Story = {
  render: () => (
    <FormControl required>
      <FormControl.Label>Name</FormControl.Label>
      <TextInput />
    </FormControl>
  ),
}

export const WithCaption: Story = {
  render: () => (
    <FormControl>
      <FormControl.Label>Name</FormControl.Label>
      <TextInput />
      <FormControl.Caption>This will be publicly visible</FormControl.Caption>
    </FormControl>
  ),
}

export const WithError: Story = {
  render: () => (
    <FormControl required>
      <FormControl.Label>Name</FormControl.Label>
      <TextInput defaultValue="Mona L!$a" />
      <FormControl.Caption>This will be publicly visible</FormControl.Caption>
      <FormControl.Validation variant="danger">Names may not contain symbols</FormControl.Validation>
    </FormControl>
  ),
}

export const WithSuccess: Story = {
  render: () => (
    <FormControl>
      <FormControl.Label>Project name</FormControl.Label>
      <TextInput defaultValue="breu-ui" />
      <FormControl.Validation variant="success">This name is available</FormControl.Validation>
    </FormControl>
  ),
}

export const Disabled: Story = {
  render: () => (
    <FormControl disabled>
      <FormControl.Label>Name</FormControl.Label>
      <TextInput defaultValue="Mona Lisa" />
    </FormControl>
  ),
}

export const HiddenLabel: Story = {
  render: () => (
    <FormControl>
      <FormControl.Label visuallyHidden>Search</FormControl.Label>
      <TextInput placeholder="Search" />
    </FormControl>
  ),
}

export const WithSelect: Story = {
  render: () => (
    <FormControl>
      <FormControl.Label>Timezone</FormControl.Label>
      <Select defaultValue="est">
        <Select.Option value="est">(UTC-05:00) Eastern Time</Select.Option>
        <Select.Option value="utc">(UTC) Coordinated Universal Time</Select.Option>
      </Select>
    </FormControl>
  ),
}

export const WithTextarea: Story = {
  render: () => (
    <FormControl>
      <FormControl.Label>Bio</FormControl.Label>
      <Textarea placeholder="Tell us a little bit about yourself" />
    </FormControl>
  ),
}
