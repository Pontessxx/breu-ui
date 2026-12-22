import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ActionList } from './ActionList.tsx'

const meta = { title: 'Tests/ActionList' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const groups = (
  <>
    <ActionList.Group>
      <ActionList.GroupHeading>Statement</ActionList.GroupHeading>
      <ActionList.Item>Download PDF</ActionList.Item>
      <ActionList.Item>Download CSV</ActionList.Item>
    </ActionList.Group>
    <ActionList.Divider />
    <ActionList.Item variant="danger">Close account</ActionList.Item>
  </>
)

/** On its own, a group is a nested list named by its title. The roles of a menu do not apply, and the list has no violations. */
export const AGroupInAPlainListIsANamedList: Story = {
  render: () => <ActionList aria-label="Account">{groups}</ActionList>,
  play: async ({ canvas }) => {
    const group = canvas.getByRole('list', { name: 'Statement' })
    await expect(group).toBeVisible()
    await expect(canvas.queryByRole('group')).not.toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Download PDF' })).toBeVisible()
  },
}

/** In a menu, the group keeps its menu roles. */
export const AGroupInAMenuIsAGroup: Story = {
  render: () => <ActionList role="menu" aria-label="Account">{groups}</ActionList>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Statement' })).toBeVisible()
    await expect(canvas.getByRole('menuitem', { name: 'Download CSV' })).toBeVisible()
    await expect(canvas.getByRole('separator')).toBeVisible()
  },
}
