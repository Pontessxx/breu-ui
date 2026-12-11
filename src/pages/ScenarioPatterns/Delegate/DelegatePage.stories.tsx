import type { Meta, StoryObj } from '@storybook/react-vite'
import { DelegatePage } from './DelegatePage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Delegate',
  component: DelegatePage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/delegate' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DelegatePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
