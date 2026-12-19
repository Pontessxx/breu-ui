import { House, Settings, User } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar } from './Sidebar.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'title', 'sections'),
    noControl('sections'),
  ),
  args: { title: 'Product UI' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** With an item open and active, because of the route. */
export const WithActivePage: Story = { parameters: { route: '/foundations/colors' } }

/** Icons are optional, item by item. Here, some have one and others do not. */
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
