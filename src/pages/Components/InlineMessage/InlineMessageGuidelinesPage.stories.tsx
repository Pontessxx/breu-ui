import type { Meta, StoryObj } from '@storybook/react-vite'
import { InlineMessageGuidelinesPage } from './InlineMessageGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/InlineMessage/Guidelines',
  component: InlineMessageGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/inlinemessage/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof InlineMessageGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
