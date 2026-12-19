import type { Meta, StoryObj } from '@storybook/react-vite'
import { OnThisPage } from './OnThisPage.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Organisms/OnThisPage',
  component: OnThisPage,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'items'),
    noControl('items'),
  ),
  args: {
    items: [
      { id: 'semantic', label: 'Semantic', level: 2 },
      { id: 'backgrounds', label: 'Backgrounds', level: 3 },
      { id: 'text', label: 'Text', level: 3 },
      { id: 'palette', label: 'Palette', level: 2 },
    ],
  },
  decorators: [(Story) => <div style={{ width: '12.5rem' }}><Story /></div>],
} satisfies Meta<typeof OnThisPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
