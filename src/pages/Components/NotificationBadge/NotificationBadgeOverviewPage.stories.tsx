import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationBadgeOverviewPage } from './NotificationBadgeOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/NotificationBadge/Overview',
  component: NotificationBadgeOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/notificationbadge' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NotificationBadgeOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
