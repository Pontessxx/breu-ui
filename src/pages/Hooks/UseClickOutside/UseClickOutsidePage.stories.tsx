import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseClickOutsidePage } from './UseClickOutsidePage.tsx'

const meta = {
  title: 'Pages/Hooks/useClickOutside',
  component: UseClickOutsidePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useClickOutside' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseClickOutsidePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
