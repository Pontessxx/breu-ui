import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmationDialogOverviewPage } from './ConfirmationDialogOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/ConfirmationDialog/Overview',
  component: ConfirmationDialogOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/confirmationdialog' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ConfirmationDialogOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
