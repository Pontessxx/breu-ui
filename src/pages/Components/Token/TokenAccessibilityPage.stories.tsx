import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenAccessibilityPage } from './TokenAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Token/Accessibility',
  component: TokenAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/token/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TokenAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
