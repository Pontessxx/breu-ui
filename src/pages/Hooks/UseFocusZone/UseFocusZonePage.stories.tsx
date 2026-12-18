import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseFocusZonePage } from './UseFocusZonePage.tsx'

const meta = {
  title: 'Pages/Hooks/useFocusZone',
  component: UseFocusZonePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useFocusZone' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseFocusZonePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
