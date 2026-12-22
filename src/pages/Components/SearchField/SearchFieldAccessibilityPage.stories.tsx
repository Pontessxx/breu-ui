import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchFieldAccessibilityPage } from './SearchFieldAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SearchField/Accessibility',
  component: SearchFieldAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/searchfield/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SearchFieldAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
