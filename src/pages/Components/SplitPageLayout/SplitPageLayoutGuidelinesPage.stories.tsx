import type { Meta, StoryObj } from '@storybook/react-vite'
import { SplitPageLayoutGuidelinesPage } from './SplitPageLayoutGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/SplitPageLayout/Guidelines',
  component: SplitPageLayoutGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/splitpagelayout/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SplitPageLayoutGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
