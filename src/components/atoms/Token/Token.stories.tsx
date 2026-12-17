import type { Meta, StoryObj } from '@storybook/react-vite'
import { GitBranch } from 'lucide-react'
import { IssueLabelToken } from './IssueLabelToken.tsx'
import { Token } from './Token.tsx'

const meta = {
  title: 'Atoms/Token',
  component: Token,
  tags: ['autodocs'],
  args: { text: 'token' },
} satisfies Meta<typeof Token>

export default meta
type Story = StoryObj<typeof meta>

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export const Default: Story = {}
export const Removable: Story = { args: { onRemove: () => {} } }
export const Interactive: Story = { args: { as: 'button', text: 'Token as button' } }
export const LeadingVisual: Story = { args: { leadingVisual: GitBranch, text: 'main' } }
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Token size="sm" text="sm" onRemove={() => {}} />
      <Token size="md" text="md" onRemove={() => {}} />
      <Token size="lg" text="lg" onRemove={() => {}} />
      <Token size="xl" text="xl" onRemove={() => {}} />
    </div>
  ),
}
export const IssueLabels: Story = {
  render: () => (
    <div style={row}>
      <IssueLabelToken text="good first issue" fillColor="var(--color-info)" />
      <IssueLabelToken text="bug" fillColor="var(--color-danger)" />
      <IssueLabelToken text="docs" />
    </div>
  ),
}
export const Overview: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'center' }}>
      <div style={row}>
        <Token size="lg" leadingVisual={GitBranch} text="main" />
        <Token size="lg" text="Remote" onRemove={() => {}} />
      </div>
      <div style={row}>
        <IssueLabelToken size="lg" text="good first issue" fillColor="var(--color-info)" />
        <IssueLabelToken size="lg" text="bug" fillColor="var(--color-danger)" />
      </div>
    </div>
  ),
}
