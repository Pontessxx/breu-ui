import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarOverviewPage } from './AvatarOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Avatar/Overview',
  component: AvatarOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/avatar' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
