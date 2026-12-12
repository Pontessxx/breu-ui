import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBarAccessibilityPage } from './ActionBarAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ActionBar/Accessibility',
  component: ActionBarAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/actionbar/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionBarAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
