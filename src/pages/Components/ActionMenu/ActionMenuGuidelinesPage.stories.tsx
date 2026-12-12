import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionMenuGuidelinesPage } from './ActionMenuGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ActionMenu/Guidelines',
  component: ActionMenuGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/actionmenu/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionMenuGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
