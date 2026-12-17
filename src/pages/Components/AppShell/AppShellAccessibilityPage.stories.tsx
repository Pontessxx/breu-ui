import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShellAccessibilityPage } from './AppShellAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/AppShell/Accessibility',
  component: AppShellAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/appshell/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AppShellAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
