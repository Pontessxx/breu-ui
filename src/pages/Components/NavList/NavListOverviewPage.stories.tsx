import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavListOverviewPage } from './NavListOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/NavList/Overview',
  component: NavListOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/navlist' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NavListOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
