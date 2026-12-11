import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from './Skeleton.tsx'

const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { shape: 'text', width: '16rem' },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Text: Story = {}
export const Box: Story = { args: { shape: 'box', width: '16rem', height: '6rem' } }
export const Avatar: Story = { args: { shape: 'avatar', width: undefined } }
