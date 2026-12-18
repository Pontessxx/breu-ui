import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResponsiveLayoutPage } from './ResponsiveLayoutPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Responsive layout',
  component: ResponsiveLayoutPage,
  parameters: { layout: 'fullscreen', route: '/patterns/responsive-layout' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ResponsiveLayoutPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
