import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineMessage } from './InlineMessage.tsx'
import { argTypes, iconProps, inCategory, textProps } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/InlineMessage',
  component: InlineMessage,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'leadingVisual'),
    inCategory('Appearance', 'variant', 'size'),
    iconProps('leadingVisual'),
    textProps('children'),
  ),
  args: { variant: 'success', children: 'Application created.' },
} satisfies Meta<typeof InlineMessage>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {}
export const Critical: Story = { args: { variant: 'critical', children: 'Could not save. Check your connection and try again.' } }
export const Warning: Story = { args: { variant: 'warning', children: 'This changes data that is already published.' } }
export const Unavailable: Story = { args: { variant: 'unavailable', children: 'Salary data could not be loaded.' } }
export const Info: Story = { args: { variant: 'info', children: 'Only you can see this note.' } }
export const Small: Story = { args: { size: 'sm' } }
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <InlineMessage variant="critical">Could not save the job.</InlineMessage>
      <InlineMessage variant="warning">This changes published data.</InlineMessage>
      <InlineMessage variant="success">Application created.</InlineMessage>
      <InlineMessage variant="unavailable">Salary data could not be loaded.</InlineMessage>
    </div>
  ),
}
