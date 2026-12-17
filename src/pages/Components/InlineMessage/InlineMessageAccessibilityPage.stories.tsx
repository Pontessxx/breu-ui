import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineMessageAccessibilityPage } from './InlineMessageAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/InlineMessage/Accessibility',
  component: InlineMessageAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/inlinemessage/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof InlineMessageAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
