import type { Meta, StoryObj } from '@storybook/react-vite'
import { Code } from './Code.tsx'
import { argTypes, inCategory, textProps } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Code',
  component: Code,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'size'),
    textProps('children'),
  ),
  args: { children: '--color-bg-hover' },
} satisfies Meta<typeof Code>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
