import type { Meta, StoryObj } from '@storybook/react-vite'
import { Moodboard } from './Moodboard.tsx'

const meta = {
  title: 'Organisms/Moodboard',
  component: Moodboard,
  decorators: [(Story) => <div style={{ maxWidth: '67.5rem', margin: '0 auto' }}><Story /></div>],
} satisfies Meta<typeof Moodboard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
