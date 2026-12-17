import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCardOverviewPage } from './StatCardOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/StatCard/Overview',
  component: StatCardOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/statcard' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StatCardOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
