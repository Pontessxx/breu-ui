import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label, type LabelVariant } from './Label.tsx'
import { argTypes, iconProps, inCategory, noControl } from '../../../stories/argTypes.ts'

const VARIANTS: LabelVariant[] = ['default', 'primary', 'secondary', 'accent', 'info', 'success', 'warning', 'danger']

const meta = {
  title: 'Atoms/Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'leadingVisual'),
    inCategory('Appearance', 'color', 'variant', 'size', 'bg', 'iconColor'),
    inCategory('Behavior', 'as'),
    iconProps('leadingVisual'),
    noControl('as'),
  ),
  args: { children: 'Label' },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const CustomColor: Story = { args: { color: 'var(--color-accent)', children: 'Custom' } }
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', maxWidth: '20rem' }}>
      {VARIANTS.map((variant) => (
        <Label key={variant} variant={variant}>
          {variant}
        </Label>
      ))}
    </div>
  ),
}
