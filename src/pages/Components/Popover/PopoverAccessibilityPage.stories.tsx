import type { Meta, StoryObj } from '@storybook/react-vite'
import { PopoverAccessibilityPage } from './PopoverAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Popover/Accessibility',
  component: PopoverAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/popover/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PopoverAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
