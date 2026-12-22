import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionListGuidelinesPage } from './ActionListGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ActionList/Guidelines',
  component: ActionListGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/actionlist/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionListGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
