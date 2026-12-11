import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenNamesPage } from './TokenNamesPage.tsx'

const meta = {
  title: 'Pages/Primitives/Token names',
  component: TokenNamesPage,
  parameters: { layout: 'fullscreen', route: '/primitives/token-names' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TokenNamesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
