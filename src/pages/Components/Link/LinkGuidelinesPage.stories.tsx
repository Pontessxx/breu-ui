import type { Meta, StoryObj } from '@storybook/react-vite'
import { LinkGuidelinesPage } from './LinkGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Link/Guidelines',
  component: LinkGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/link/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LinkGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
