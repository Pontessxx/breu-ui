import type { Meta, StoryObj } from '@storybook/react-vite'
import { AutocompleteGuidelinesPage } from './AutocompleteGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Autocomplete/Guidelines',
  component: AutocompleteGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/autocomplete/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AutocompleteGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
