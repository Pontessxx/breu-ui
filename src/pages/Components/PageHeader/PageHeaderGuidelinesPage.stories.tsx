import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeaderGuidelinesPage } from './PageHeaderGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/PageHeader/Guidelines',
  component: PageHeaderGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/pageheader/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PageHeaderGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
