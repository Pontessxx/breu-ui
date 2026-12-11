import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextSample } from './TextSample.tsx'

const meta = {
  title: 'Molecules/TextSample',
  component: TextSample,
  tags: ['autodocs'],
  args: { textStyle: 'h1' },
  argTypes: { textStyle: { control: 'select', options: ['display', 'h1', 'h2', 'h3', 'body-lg', 'body', 'body-sm', 'label'] } },
} satisfies Meta<typeof TextSample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Label: Story = { args: { textStyle: 'label', children: 'Section label' } }
