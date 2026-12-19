import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { NotificationMessagingPage } from './NotificationMessagingPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Notification messaging',
  component: NotificationMessagingPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/patterns/notification-messaging' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof NotificationMessagingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
