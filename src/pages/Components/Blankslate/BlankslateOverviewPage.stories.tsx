import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlankslateOverviewPage } from './BlankslateOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Blankslate/Overview',
  component: BlankslateOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/blankslate' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BlankslateOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
