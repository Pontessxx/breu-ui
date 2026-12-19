import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBar } from './ProgressBar.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Accessibility', 'aria-label'),
    inCategory('Content', 'children'),
    inCategory('Appearance', 'bg', 'barSize', 'animated', 'inline'),
    inCategory('State', 'progress'),
    noControl('children'),
  ),
  args: { progress: 33, 'aria-label': '4 of 12 tasks completed' },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Animated: Story = { args: { animated: true } }
export const Large: Story = { args: { barSize: 'lg' } }
export const CustomColor: Story = { args: { bg: 'success', style: { backgroundColor: 'var(--color-info)' } } }
export const Segments: Story = {
  render: () => (
    <ProgressBar aria-valuenow={50} aria-label="Applications: 30% offers, 15% interviews, 5% closed">
      <ProgressBar.Item progress={30} bg="success" />
      <ProgressBar.Item progress={15} bg="accent" />
      <ProgressBar.Item progress={5} bg="danger" />
    </ProgressBar>
  ),
}
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <ProgressBar barSize="sm" progress={33} aria-label="Small" />
      <ProgressBar progress={50} aria-label="Default" />
      <ProgressBar barSize="lg" progress={66} aria-label="Large" />
    </div>
  ),
}
