import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionMenuAccessibilityPage } from './ActionMenuAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ActionMenu/Accessibility',
  component: ActionMenuAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/actionmenu/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionMenuAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
