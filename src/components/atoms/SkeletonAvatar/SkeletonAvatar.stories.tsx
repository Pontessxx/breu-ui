import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonAvatar } from './SkeletonAvatar.tsx'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/SkeletonAvatar',
  component: SkeletonAvatar,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'size', 'square'),
  ),
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonAvatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <SkeletonAvatar {...args} />
      <SkeletonAvatar size="3rem" />
      <SkeletonAvatar size="3rem" square />
    </div>
  ),
}
export const Square: Story = { args: { size: '3rem', square: true } }
