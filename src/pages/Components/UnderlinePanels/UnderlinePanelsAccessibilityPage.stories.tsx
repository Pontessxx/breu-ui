import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlinePanelsAccessibilityPage } from './UnderlinePanelsAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlinePanels/Accessibility',
  component: UnderlinePanelsAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinepanels/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlinePanelsAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
