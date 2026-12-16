import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmationDialogAccessibilityPage } from './ConfirmationDialogAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/ConfirmationDialog/Accessibility',
  component: ConfirmationDialogAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/confirmationdialog/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ConfirmationDialogAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
