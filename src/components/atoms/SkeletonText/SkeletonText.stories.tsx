import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonText } from './SkeletonText.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/SkeletonText',
  component: SkeletonText,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'size', 'lines', 'maxWidth'),
  ),
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { lines: 3 } }
export const Title: Story = { args: { size: 'titleLarge', maxWidth: '12rem' } }
