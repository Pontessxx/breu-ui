import type { Meta, StoryObj } from '@storybook/react-vite'
import { AutocompleteAccessibilityPage } from './AutocompleteAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Autocomplete/Accessibility',
  component: AutocompleteAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/autocomplete/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AutocompleteAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
