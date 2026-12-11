import type { Meta, StoryObj } from '@storybook/react-vite'
import { Hero } from './Hero.tsx'

const meta = {
  title: 'Organisms/Hero',
  component: Hero,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: '67.5rem', margin: '0 auto' }}><Story /></div>],
} satisfies Meta<typeof Hero>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
