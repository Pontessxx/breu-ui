import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewPage } from './ViewPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/View',
  component: ViewPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/view' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ViewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
