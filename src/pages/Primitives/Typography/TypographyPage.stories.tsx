import type { Meta, StoryObj } from '@storybook/react-vite'
import { TypographyPage } from './TypographyPage.tsx'

const meta = {
  title: 'Pages/Primitives/Typography',
  component: TypographyPage,
  parameters: { layout: 'fullscreen', route: '/primitives/typography' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TypographyPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
