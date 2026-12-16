import type { Meta, StoryObj } from '@storybook/react-vite'
import { PaginationAccessibilityPage } from './PaginationAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Pagination/Accessibility',
  component: PaginationAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/pagination/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PaginationAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
