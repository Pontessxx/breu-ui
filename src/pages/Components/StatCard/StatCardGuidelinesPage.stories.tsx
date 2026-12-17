import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCardGuidelinesPage } from './StatCardGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/StatCard/Guidelines',
  component: StatCardGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/statcard/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof StatCardGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
