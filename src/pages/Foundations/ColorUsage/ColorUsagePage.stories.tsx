import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorUsagePage } from './ColorUsagePage.tsx'

const meta = {
  title: 'Pages/Foundations/Color usage',
  component: ColorUsagePage,
  parameters: { layout: 'fullscreen', route: '/foundations/colors' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ColorUsagePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
