import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseOnlineStatusPage } from './UseOnlineStatusPage.tsx'

const meta = {
  title: 'Pages/Hooks/useOnlineStatus',
  component: UseOnlineStatusPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useOnlineStatus' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseOnlineStatusPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
