import type { Meta, StoryObj } from '@storybook/react-vite'
import { NotificationMessagingPage } from './NotificationMessagingPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Notification messaging',
  component: NotificationMessagingPage,
  parameters: { layout: 'fullscreen', route: '/patterns/notification-messaging' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NotificationMessagingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
