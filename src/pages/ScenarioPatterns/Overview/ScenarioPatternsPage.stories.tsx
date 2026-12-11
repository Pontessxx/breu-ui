import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScenarioPatternsPage } from './ScenarioPatternsPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Overview',
  component: ScenarioPatternsPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ScenarioPatternsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
