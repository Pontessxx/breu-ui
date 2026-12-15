import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectAccessibilityPage } from './SelectAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Select/Accessibility',
  component: SelectAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/select/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SelectAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
