import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeaderAccessibilityPage } from './PageHeaderAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/PageHeader/Accessibility',
  component: PageHeaderAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/pageheader/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PageHeaderAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
