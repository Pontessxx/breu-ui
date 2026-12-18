import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseThemePage } from './UseThemePage.tsx'

const meta = {
  title: 'Pages/Hooks/useTheme',
  component: UseThemePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useTheme' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseThemePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
