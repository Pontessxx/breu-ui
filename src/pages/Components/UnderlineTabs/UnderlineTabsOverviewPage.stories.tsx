import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { UnderlineTabsOverviewPage } from './UnderlineTabsOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineTabs/Overview',
  component: UnderlineTabsOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/underlinetabs' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineTabsOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
