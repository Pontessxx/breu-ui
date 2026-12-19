import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { ToastProvider } from '../../../components/molecules/Toast/ToastProvider.tsx'
import { ToastOverviewPage } from './ToastOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Toast/Overview',
  component: ToastOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/toast' },
  decorators: [(Story) => <ToastProvider><div style={{ padding: '1.75rem' }}><Story /></div></ToastProvider>],
} satisfies Meta<typeof ToastOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
