import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputOverviewPage } from './TextInputOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/TextInput/Overview',
  component: TextInputOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/textinput' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
