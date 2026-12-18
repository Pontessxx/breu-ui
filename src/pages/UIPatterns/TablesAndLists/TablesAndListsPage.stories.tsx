import type { Meta, StoryObj } from '@storybook/react-vite'
import { TablesAndListsPage } from './TablesAndListsPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Tables and lists',
  component: TablesAndListsPage,
  parameters: { layout: 'fullscreen', route: '/patterns/tables-and-lists' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TablesAndListsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
