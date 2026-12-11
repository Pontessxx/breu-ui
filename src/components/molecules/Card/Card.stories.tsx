import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card.tsx'

const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Primitives',
    description: 'Design tokens for color, spacing, and typography.',
    to: '/primitives/color',
  },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LongText: Story = {
  args: {
    title: 'Contributing',
    description: 'Guidelines for contributing to the Breu library, including how to propose a new component and how to review one.',
  },
}
