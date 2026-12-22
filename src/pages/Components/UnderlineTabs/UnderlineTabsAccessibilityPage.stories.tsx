import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlineTabsAccessibilityPage } from './UnderlineTabsAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineTabs/Accessibility',
  component: UnderlineTabsAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinetabs/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineTabsAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
