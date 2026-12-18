import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseDisclosurePage } from './UseDisclosurePage.tsx'

const meta = {
  title: 'Pages/Hooks/useDisclosure',
  component: UseDisclosurePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useDisclosure' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseDisclosurePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
