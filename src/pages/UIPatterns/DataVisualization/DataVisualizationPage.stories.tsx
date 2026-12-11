import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataVisualizationPage } from './DataVisualizationPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Data visualization',
  component: DataVisualizationPage,
  parameters: { layout: 'fullscreen', route: '/patterns/data-visualization' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DataVisualizationPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
