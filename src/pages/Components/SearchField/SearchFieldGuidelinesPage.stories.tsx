import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchFieldGuidelinesPage } from './SearchFieldGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SearchField/Guidelines',
  component: SearchFieldGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/searchfield/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SearchFieldGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
