import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { BreadcrumbsOverviewPage } from './BreadcrumbsOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Breadcrumbs/Overview',
  component: BreadcrumbsOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/breadcrumbs' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BreadcrumbsOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
