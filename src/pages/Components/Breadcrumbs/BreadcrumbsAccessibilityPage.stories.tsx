import type { Meta, StoryObj } from '@storybook/react-vite'
import { BreadcrumbsAccessibilityPage } from './BreadcrumbsAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Breadcrumbs/Accessibility',
  component: BreadcrumbsAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/breadcrumbs/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BreadcrumbsAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
