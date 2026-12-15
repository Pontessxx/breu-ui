import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioOverviewPage } from './RadioOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Radio/Overview',
  component: RadioOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/radio' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
