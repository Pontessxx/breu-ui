import type { Meta, StoryObj } from '@storybook/react-vite'
import { SpinnerOverviewPage } from './SpinnerOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Spinner/Overview',
  component: SpinnerOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/spinner' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SpinnerOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
