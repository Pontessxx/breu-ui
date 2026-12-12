import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionMenuOverviewPage } from './ActionMenuOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ActionMenu/Overview',
  component: ActionMenuOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/actionmenu' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionMenuOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
