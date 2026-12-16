import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmationDialogGuidelinesPage } from './ConfirmationDialogGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ConfirmationDialog/Guidelines',
  component: ConfirmationDialogGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/confirmationdialog/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ConfirmationDialogGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
