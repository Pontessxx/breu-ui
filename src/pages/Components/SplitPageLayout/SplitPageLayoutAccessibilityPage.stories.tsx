import type { Meta, StoryObj } from '@storybook/react-vite'
import { SplitPageLayoutAccessibilityPage } from './SplitPageLayoutAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/SplitPageLayout/Accessibility',
  component: SplitPageLayoutAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/splitpagelayout/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SplitPageLayoutAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
