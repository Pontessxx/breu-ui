import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInputGuidelinesPage } from './TextInputGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/TextInput/Guidelines',
  component: TextInputGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/textinput/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
