import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShellOverviewPage } from './AppShellOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/AppShell/Overview',
  component: AppShellOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/appshell' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AppShellOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
