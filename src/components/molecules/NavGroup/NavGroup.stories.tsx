import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavGroup } from './NavGroup.tsx'

const meta = {
  title: 'Molecules/NavGroup',
  component: NavGroup,
  tags: ['autodocs'],
  args: {
    label: 'Foundations',
    items: [
      { label: 'Colors', to: '/foundations/colors' },
      { label: 'Typography', to: '/foundations/typography' },
      { label: 'Spacing', to: '/foundations/spacing' },
    ],
  },
  decorators: [(Story) => <div style={{ width: '13rem' }}><Story /></div>],
} satisfies Meta<typeof NavGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}

export const Open: Story = { args: { forceOpen: true } }

/** Abre sozinho quando a rota atual é de um dos itens. */
export const OpenByRoute: Story = { parameters: { route: '/foundations/typography' } }
