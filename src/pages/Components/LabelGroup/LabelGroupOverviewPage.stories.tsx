import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelGroupOverviewPage } from './LabelGroupOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/LabelGroup/Overview',
  component: LabelGroupOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/labelgroup' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelGroupOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
