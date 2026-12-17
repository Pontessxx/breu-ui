import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarStackOverviewPage } from './AvatarStackOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/AvatarStack/Overview',
  component: AvatarStackOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/avatarstack' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarStackOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
