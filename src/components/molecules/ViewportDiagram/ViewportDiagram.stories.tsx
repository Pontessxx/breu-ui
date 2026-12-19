import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewportDiagram } from './ViewportDiagram.tsx'

const meta = {
  title: 'Molecules/ViewportDiagram',
  component: ViewportDiagram, tags: ['autodocs'],
} satisfies Meta<typeof ViewportDiagram>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
