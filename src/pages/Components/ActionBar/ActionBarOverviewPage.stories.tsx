import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBarOverviewPage } from './ActionBarOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ActionBar/Overview',
  component: ActionBarOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/actionbar' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionBarOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
