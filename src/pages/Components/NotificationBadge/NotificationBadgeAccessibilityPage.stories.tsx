import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationBadgeAccessibilityPage } from './NotificationBadgeAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/NotificationBadge/Accessibility',
  component: NotificationBadgeAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/notificationbadge/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NotificationBadgeAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
