import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { PaginationGuidelinesPage } from './PaginationGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Pagination/Guidelines',
  component: PaginationGuidelinesPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/pagination/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PaginationGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
