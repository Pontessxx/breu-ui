import type { Meta, StoryObj } from '@storybook/react-vite'
import { PaginationOverviewPage } from './PaginationOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Pagination/Overview',
  component: PaginationOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/pagination' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PaginationOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
