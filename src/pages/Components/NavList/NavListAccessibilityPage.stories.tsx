import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavListAccessibilityPage } from './NavListAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/NavList/Accessibility',
  component: NavListAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/navlist/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NavListAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
