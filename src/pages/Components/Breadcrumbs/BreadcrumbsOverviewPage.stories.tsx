import type { Meta, StoryObj } from '@storybook/react-vite'
import { BreadcrumbsOverviewPage } from './BreadcrumbsOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Breadcrumbs/Overview',
  component: BreadcrumbsOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/breadcrumbs' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BreadcrumbsOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
