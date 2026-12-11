import type { Meta, StoryObj } from '@storybook/react-vite'
import { Code } from '../../atoms/Code/Code.tsx'
import { DocsTable } from './DocsTable.tsx'

const meta = {
  title: 'Organisms/DocsTable',
  component: DocsTable,
  tags: ['autodocs'],
  args: {
    columns: ['Word', 'Meaning', 'Example'],
    rows: [
      ['hover', 'The pointer is over it', <Code key="a" size="md">--color-bg-hover</Code>],
      ['subtle', 'A soft tint, for backgrounds', <Code key="b" size="md">--color-accent-subtle</Code>],
    ],
  },
} satisfies Meta<typeof DocsTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
