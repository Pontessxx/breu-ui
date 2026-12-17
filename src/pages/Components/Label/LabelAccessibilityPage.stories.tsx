import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelAccessibilityPage } from './LabelAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Label/Accessibility',
  component: LabelAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/label/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
