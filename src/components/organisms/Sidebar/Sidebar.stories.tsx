import { House, Settings, User } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from './Sidebar.tsx'

const meta = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  args: { title: 'Product UI' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Com um item aberto e ativo, por causa da rota. */
export const WithActivePage: Story = { parameters: { route: '/foundations/colors' } }

/** Os ícones são opcionais, item por item. Aqui, uns têm e outros não. */
export const WithIcons: Story = {
  args: {
    sections: [
      {
        title: 'Getting Started',
        items: [
          { label: 'Introduction', to: '/', icon: House },
          { label: 'Settings', icon: Settings, children: [{ label: 'Account', to: '/settings/account', icon: User }, { label: 'Billing', to: '/settings/billing' }] },
          { label: 'Contributing', to: '/contributing' },
        ],
      },
    ],
  },
}
