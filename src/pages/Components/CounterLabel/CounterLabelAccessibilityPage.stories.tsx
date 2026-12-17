import type { Meta, StoryObj } from '@storybook/react-vite'
import { CounterLabelAccessibilityPage } from './CounterLabelAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/CounterLabel/Accessibility',
  component: CounterLabelAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/counterlabel/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CounterLabelAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
