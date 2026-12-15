import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleSwitchOverviewPage } from './ToggleSwitchOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ToggleSwitch/Overview',
  component: ToggleSwitchOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/toggleswitch' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ToggleSwitchOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
