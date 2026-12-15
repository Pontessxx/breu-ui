import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextareaAccessibilityPage } from './TextareaAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Textarea/Accessibility',
  component: TextareaAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/textarea/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextareaAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
