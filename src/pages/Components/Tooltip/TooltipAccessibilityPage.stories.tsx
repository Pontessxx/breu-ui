import type { Meta, StoryObj } from '@storybook/react-vite'
import { TooltipAccessibilityPage } from './TooltipAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Tooltip/Accessibility',
  component: TooltipAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/tooltip/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TooltipAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
