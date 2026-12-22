import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyButtonAccessibilityPage } from './CopyButtonAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/CopyButton/Accessibility',
  component: CopyButtonAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/copybutton/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CopyButtonAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
