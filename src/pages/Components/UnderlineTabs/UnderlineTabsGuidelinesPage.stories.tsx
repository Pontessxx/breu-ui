import type { Meta, StoryObj } from '@storybook/react-vite'
import { UnderlineTabsGuidelinesPage } from './UnderlineTabsGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/UnderlineTabs/Guidelines',
  component: UnderlineTabsGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/underlinetabs/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UnderlineTabsGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
