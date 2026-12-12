import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageTabs } from './PageTabs.tsx'

const meta = {
  title: 'Molecules/PageTabs',
  component: PageTabs,
  tags: ['autodocs'],
  parameters: { route: '/components/button/guidelines' },
  args: {
    label: 'Button',
    items: [
      { label: 'Overview', to: '/components/button', end: true },
      { label: 'Guidelines', to: '/components/button/guidelines' },
      { label: 'Accessibility', to: '/components/button/accessibility' },
    ],
  },
} satisfies Meta<typeof PageTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
