import type { Meta, StoryObj } from '@storybook/react-vite'
import { CustomizePage } from './CustomizePage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Customize',
  component: CustomizePage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/customize' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CustomizePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
