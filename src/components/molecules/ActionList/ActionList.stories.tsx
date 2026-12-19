import { Copy, Pencil, Trash2 } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionList } from './ActionList.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/ActionList',
  component: ActionList,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'showDividers'),
    inCategory('Behavior', 'selectionVariant'),
    inCategory('Accessibility', 'role'),
    noControl('children'),
  ),
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof ActionList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <>
        <ActionList.Item>Item one</ActionList.Item>
        <ActionList.Item>Item two</ActionList.Item>
      </>
    ),
  },
}

export const WithVisuals: Story = {
  args: {
    children: (
      <>
        <ActionList.Item>
          <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
          Edit
          <ActionList.TrailingVisual>⌘E</ActionList.TrailingVisual>
        </ActionList.Item>
        <ActionList.Item>
          <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
          Duplicate
          <ActionList.Description>Keeps the tags</ActionList.Description>
        </ActionList.Item>
        <ActionList.Divider />
        <ActionList.Item variant="danger">
          <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
          Delete
        </ActionList.Item>
      </>
    ),
  },
}
