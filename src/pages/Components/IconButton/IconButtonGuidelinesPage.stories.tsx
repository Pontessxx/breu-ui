import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButtonGuidelinesPage } from './IconButtonGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/IconButton/Guidelines',
  component: IconButtonGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/iconbutton/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof IconButtonGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
