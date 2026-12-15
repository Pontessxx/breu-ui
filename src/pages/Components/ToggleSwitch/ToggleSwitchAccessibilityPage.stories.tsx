import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleSwitchAccessibilityPage } from './ToggleSwitchAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ToggleSwitch/Accessibility',
  component: ToggleSwitchAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/toggleswitch/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ToggleSwitchAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
