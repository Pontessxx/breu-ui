import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label, type LabelVariant } from './Label.tsx'

const VARIANTS: LabelVariant[] = ['default', 'primary', 'secondary', 'accent', 'info', 'success', 'warning', 'danger']

const meta = { title: 'Atoms/Label', component: Label, tags: ['autodocs'], args: { children: 'Label' } } satisfies Meta<typeof Label>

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
