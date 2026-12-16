import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlineNavGuidelinesPage } from './UnderlineNavGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineNav/Guidelines',
  component: UnderlineNavGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinenav/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineNavGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
