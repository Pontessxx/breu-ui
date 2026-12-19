import type { Meta, StoryObj } from '@storybook/react-vite'
import { CircleCheck, Search, X } from 'lucide-react'
import { TextInput } from './TextInput.tsx'
import { argTypes, disabledArgType, iconProps, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/TextInput',
  component: TextInput,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'placeholder', 'leadingVisual', 'trailingVisual', 'trailingAction'),
    inCategory('Accessibility', 'aria-label'),
    iconProps('leadingVisual', 'trailingVisual'),
    noControl('trailingAction'),
    inCategory('Appearance', 'controlSize', 'monospace'),
    inCategory('State', 'loading', 'loaderPosition', 'loaderText', 'validationStatus'),
    disabledArgType,
  ),
  args: { placeholder: 'Email address', 'aria-label': 'Email address' },
  decorators: [(Story) => <div style={{ maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'mona@' } }
export const Disabled: Story = { args: { disabled: true } }
export const Monospace: Story = { args: { monospace: true, defaultValue: 'ghp_a1b2c3d4' } }

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <TextInput key={size} controlSize={size} aria-label={size} placeholder={`Size ${size}`} />
      ))}
    </div>
  ),
}

export const LeadingVisual: Story = { args: { leadingVisual: Search, placeholder: 'Search' } }
export const TextVisual: Story = { args: { leadingVisual: '$', placeholder: '0.00', 'aria-label': 'Amount' } }
export const TrailingVisual: Story = { args: { trailingVisual: CircleCheck, defaultValue: 'breu-ui' } }
export const TrailingAction: Story = {
  args: { defaultValue: 'Mona Lisa', trailingAction: <TextInput.Action icon={X} aria-label="Clear input" /> },
}
export const Loading: Story = { args: { loading: true, loaderText: 'Checking the name', defaultValue: 'breu-ui' } }
export const LoadingLeading: Story = { args: { loading: true, leadingVisual: Search, loaderText: 'Searching', defaultValue: 'breu' } }
