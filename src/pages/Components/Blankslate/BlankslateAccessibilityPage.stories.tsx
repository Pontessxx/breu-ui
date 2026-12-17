import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlankslateAccessibilityPage } from './BlankslateAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Blankslate/Accessibility',
  component: BlankslateAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/blankslate/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof BlankslateAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
