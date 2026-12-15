import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToggleSwitchGuidelinesPage } from './ToggleSwitchGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ToggleSwitch/Guidelines',
  component: ToggleSwitchGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/toggleswitch/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ToggleSwitchGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
