import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCardAccessibilityPage } from './StatCardAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/StatCard/Accessibility',
  component: StatCardAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/statcard/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StatCardAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
