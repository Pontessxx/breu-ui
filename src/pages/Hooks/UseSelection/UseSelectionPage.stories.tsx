import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseSelectionPage } from './UseSelectionPage.tsx'

const meta = {
  title: 'Pages/Hooks/useSelection',
  component: UseSelectionPage,
  parameters: { layout: 'fullscreen', route: '/hooks/useSelection' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseSelectionPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
