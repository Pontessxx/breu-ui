import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationBadgeGuidelinesPage } from './NotificationBadgeGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/NotificationBadge/Guidelines',
  component: NotificationBadgeGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/notificationbadge/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NotificationBadgeGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
