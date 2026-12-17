import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkeletonText } from './SkeletonText.tsx'

const meta = {
  title: 'Atoms/SkeletonText',
  component: SkeletonText,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof SkeletonText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { lines: 3 } }
export const Title: Story = { args: { size: 'titleLarge', maxWidth: '12rem' } }
