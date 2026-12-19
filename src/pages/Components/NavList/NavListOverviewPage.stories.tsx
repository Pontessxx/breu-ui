import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, repeatedLandmarks } from '../../../stories/a11y.ts'
import { NavListOverviewPage } from './NavListOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/NavList/Overview',
  component: NavListOverviewPage,
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', route: '/components/navlist' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof NavListOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
