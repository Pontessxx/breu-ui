import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlineNavOverviewPage } from './UnderlineNavOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineNav/Overview',
  component: UnderlineNavOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinenav' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineNavOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
