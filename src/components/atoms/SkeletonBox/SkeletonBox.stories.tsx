import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonBox } from './SkeletonBox.tsx'
import { argTypes, choices, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/SkeletonBox',
  component: SkeletonBox,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'width', 'height'),
    inCategory('Behavior', 'delay'),
    choices('delay', 'short', 'long'),
  ),
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonBox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { width: '16rem', height: '8rem' } }
export const Delayed: Story = { args: { height: '4rem', delay: 'long' } }
