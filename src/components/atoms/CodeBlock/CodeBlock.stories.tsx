import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from './CodeBlock.tsx'

const meta = {
  title: 'Atoms/CodeBlock',
  component: CodeBlock,
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { title: 'main.tsx', children: "import './styles/tokens/tokens.css'\n\ninitTheme()" },
}
