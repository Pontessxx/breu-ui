import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from './CodeBlock.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'title'),
  ),
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { title: 'main.tsx', children: "import './styles/tokens/tokens.css'\n\ninitTheme()" },
}
