import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { SplitPageLayoutOverviewPage } from './SplitPageLayoutOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/SplitPageLayout/Overview',
  component: SplitPageLayoutOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/splitpagelayout' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SplitPageLayoutOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
