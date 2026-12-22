import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlockAccessibilityPage } from './CodeBlockAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/CodeBlock/Accessibility',
  component: CodeBlockAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/codeblock/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeBlockAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
