import type { Meta, StoryObj } from '@storybook/react-vite'
import { TableAccessibilityPage } from './TableAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Table/Accessibility',
  component: TableAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/table/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TableAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
