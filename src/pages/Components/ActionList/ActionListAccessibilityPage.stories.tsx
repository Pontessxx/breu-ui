import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionListAccessibilityPage } from './ActionListAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ActionList/Accessibility',
  component: ActionListAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/actionlist/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionListAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
