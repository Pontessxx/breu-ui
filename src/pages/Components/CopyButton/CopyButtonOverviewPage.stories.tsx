import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyButtonOverviewPage } from './CopyButtonOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/CopyButton/Overview',
  component: CopyButtonOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/copybutton' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CopyButtonOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
