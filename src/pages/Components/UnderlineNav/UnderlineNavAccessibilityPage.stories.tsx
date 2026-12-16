import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlineNavAccessibilityPage } from './UnderlineNavAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineNav/Accessibility',
  component: UnderlineNavAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinenav/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineNavAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
