import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from '../../atoms/Label/Label.tsx'
import { LabelGroup } from './LabelGroup.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const children = ['Remote', 'Senior', 'React', 'TypeScript', 'Design system'].map((name) => <Label key={name}>{name}</Label>)

const meta = {
  title: 'Molecules/LabelGroup',
  component: LabelGroup,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'visibleChildCount', 'overflowStyle'),
    inCategory('Behavior', 'as'),
    noControl('children', 'visibleChildCount', 'as'),
  ),
  args: { children },
  decorators: [(Story) => <div style={{ width: '18rem' }}><Story /></div>],
} satisfies Meta<typeof LabelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Truncated: Story = { args: { visibleChildCount: 3 } }
export const Auto: Story = { args: { visibleChildCount: 'auto' } }
