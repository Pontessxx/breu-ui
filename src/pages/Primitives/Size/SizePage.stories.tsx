import type { Meta, StoryObj } from '@storybook/react-vite'
import { SizePage } from './SizePage.tsx'

const meta = {
  title: 'Pages/Primitives/Size',
  component: SizePage,
  parameters: { layout: 'fullscreen', route: '/primitives/size' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SizePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
