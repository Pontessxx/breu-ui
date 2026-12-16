import type { Meta, StoryObj } from '@storybook/react-vite'
import { PaginationGuidelinesPage } from './PaginationGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Pagination/Guidelines',
  component: PaginationGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/pagination/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PaginationGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
