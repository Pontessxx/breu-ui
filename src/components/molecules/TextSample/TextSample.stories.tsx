import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextSample } from './TextSample.tsx'
import { argTypes, choices, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/TextSample',
  component: TextSample,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'textStyle'),
    choices('textStyle', 'display', 'h1', 'h2', 'h3', 'body-lg', 'body', 'body-sm', 'label'),
  ),
  args: { textStyle: 'h1' },
} satisfies Meta<typeof TextSample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Label: Story = { args: { textStyle: 'label', children: 'Section label' } }
