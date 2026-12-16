import type { Meta, StoryObj } from '@storybook/react-vite'
import { DialogGuidelinesPage } from './DialogGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Dialog/Guidelines',
  component: DialogGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/dialog/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof DialogGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
