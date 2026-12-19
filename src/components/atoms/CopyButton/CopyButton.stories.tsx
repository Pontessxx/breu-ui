import type { Meta, StoryObj } from '@storybook/react-vite'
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
