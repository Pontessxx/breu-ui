import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarStackGuidelinesPage } from './AvatarStackGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/AvatarStack/Guidelines',
  component: AvatarStackGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/avatarstack/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof AvatarStackGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
