import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardAccessibilityPage } from './CardAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/Card/Accessibility',
  component: CardAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/card/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CardAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
