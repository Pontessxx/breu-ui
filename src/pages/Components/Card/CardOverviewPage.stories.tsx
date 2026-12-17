import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardOverviewPage } from './CardOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Card/Overview',
  component: CardOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/card' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CardOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
