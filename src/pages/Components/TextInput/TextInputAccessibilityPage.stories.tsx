import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputAccessibilityPage } from './TextInputAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/TextInput/Accessibility',
  component: TextInputAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/textinput/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
