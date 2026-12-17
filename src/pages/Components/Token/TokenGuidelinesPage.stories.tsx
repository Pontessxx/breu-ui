import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenGuidelinesPage } from './TokenGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Token/Guidelines',
  component: TokenGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/token/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TokenGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
