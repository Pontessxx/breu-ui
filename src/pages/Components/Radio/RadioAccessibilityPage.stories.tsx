import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioAccessibilityPage } from './RadioAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Radio/Accessibility',
  component: RadioAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/radio/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
