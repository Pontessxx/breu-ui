import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionListOverviewPage } from './ActionListOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ActionList/Overview',
  component: ActionListOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/actionlist' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionListOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
