import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutPage } from './LayoutPage.tsx'

const meta = {
  title: 'Pages/Foundations/Layout',
  component: LayoutPage,
  parameters: { layout: 'fullscreen', route: '/foundations/layout' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LayoutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
