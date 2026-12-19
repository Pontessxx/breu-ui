import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { PaginationOverviewPage } from './PaginationOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Pagination/Overview',
  component: PaginationOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/pagination' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PaginationOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
