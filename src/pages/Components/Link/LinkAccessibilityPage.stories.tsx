import type { Meta, StoryObj } from '@storybook/react-vite'
import { LinkAccessibilityPage } from './LinkAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Link/Accessibility',
  component: LinkAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/link/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LinkAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
