import type { Meta, StoryObj } from '@storybook/react-vite'
import { BreadcrumbsGuidelinesPage } from './BreadcrumbsGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Breadcrumbs/Guidelines',
  component: BreadcrumbsGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/breadcrumbs/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BreadcrumbsGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
