import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelGroupAccessibilityPage } from './LabelGroupAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/LabelGroup/Accessibility',
  component: LabelGroupAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/labelgroup/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelGroupAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
