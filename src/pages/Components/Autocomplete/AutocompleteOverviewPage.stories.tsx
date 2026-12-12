import type { Meta, StoryObj } from '@storybook/react-vite'
import { AutocompleteOverviewPage } from './AutocompleteOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Autocomplete/Overview',
  component: AutocompleteOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/autocomplete' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AutocompleteOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
