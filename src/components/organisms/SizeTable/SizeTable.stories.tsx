import type { Meta, StoryObj } from '@storybook/react-vite'
import { SizeTable } from './SizeTable.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Organisms/SizeTable',
  component: SizeTable,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'rows'),
    inCategory('Appearance', 'source'),
    noControl('rows'),
  ),
} satisfies Meta<typeof SizeTable>

export default meta
type Story = StoryObj<typeof meta>

export const Control: Story = {
  args: { rows: ['sm', 'md', 'lg', 'xl'].map((step) => ({ name: `--control-${step}`, preview: 'control' as const })) },
}

export const Spacing: Story = {
  args: { rows: ['2xs', 'xs', 'sm', 'md', 'lg'].map((step) => ({ name: `--space-${step}`, preview: 'space' as const })) },
}

export const FontSize: Story = {
  args: { rows: ['sm', 'md', 'lg', '2xl'].map((step) => ({ name: `--font-size-${step}`, preview: 'font' as const })) },
}

/** Without `preview`, the column is hidden. */
export const ValuesOnly: Story = {
  args: { rows: ['sm', 'md', 'lg', 'xl'].map((step) => ({ name: `--breakpoint-${step}` })) },
}

export const ControlSpacing: Story = {
  args: {
    rows: ['', '-gap', '-padding-block', '-padding-inline-normal'].map((suffix) => ({ name: `--control-md${suffix}`, preview: 'tier' as const })),
  },
}

export const Stack: Story = {
  args: {
    rows: [
      { name: '--stack-gap-normal', preview: 'stack' },
      { name: '--stack-padding-normal', preview: 'stack' },
    ],
  },
}

export const Outline: Story = {
  args: { rows: ['width', 'offset'].map((name) => ({ name: `--outline-focus-${name}`, preview: 'outline' as const })) },
}

/** Without `source`, the Source value column is hidden. */
export const NotMeasured: Story = {
  args: { source: false, rows: ['narrow', 'regular', 'wide'].map((name) => ({ name: `--viewport-${name}` })) },
}
