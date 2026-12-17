import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Card } from './Card.tsx'

const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    children: (
      <Card.Body>
        <Card.Heading to="/primitives/color">Primitives</Card.Heading>
        <Card.Description>Design tokens for color, spacing, and typography.</Card.Description>
      </Card.Body>
    ),
  },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithHeader: Story = {
  args: {
    children: (
      <>
        <Card.Header>
          <Card.Heading>Recent transactions</Card.Heading>
          <Button size="sm" variant="ghost" trailingVisual={ArrowRight}>
            View all
          </Button>
        </Card.Header>
        <Card.Body>
          <Card.Description>Salary, rent and groceries.</Card.Description>
        </Card.Body>
      </>
    ),
  },
}
