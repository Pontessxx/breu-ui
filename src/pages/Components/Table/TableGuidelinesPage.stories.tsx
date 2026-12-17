import type { Meta, StoryObj } from '@storybook/react-vite'
import { TableGuidelinesPage } from './TableGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Table/Guidelines',
  component: TableGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/table/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TableGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
