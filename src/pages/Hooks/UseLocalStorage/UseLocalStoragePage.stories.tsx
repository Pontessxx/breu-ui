import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseLocalStoragePage } from './UseLocalStoragePage.tsx'

const meta = {
  title: 'Pages/Hooks/useLocalStorage',
  component: UseLocalStoragePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useLocalStorage' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseLocalStoragePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
