import type { Meta, StoryObj } from '@storybook/react-vite'
import { Code } from '../Code/Code.tsx'
import { CopyButton } from './CopyButton.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'value'),
  ),
  args: { value: '--color-bg' },
} satisfies Meta<typeof CopyButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** The usual place for it: right after the value it copies. */
export const NextToAValue: Story = {
  render: (args) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
      <Code size="md">{args.value}</Code>
      <CopyButton {...args} />
    </span>
  ),
}
