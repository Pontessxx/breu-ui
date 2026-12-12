import { Copy, Pencil, Trash2 } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionList } from './ActionList.tsx'

const meta = {
  title: 'Molecules/ActionList',
  component: ActionList,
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
