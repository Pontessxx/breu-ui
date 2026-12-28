import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Avatar } from '../../atoms/Avatar/Avatar.tsx'
import { AvatarStack } from './AvatarStack.tsx'

const meta = { title: 'Tests/AvatarStack' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const people = ['Ana Souza', 'Bruno Lima', 'Carla Dias', 'Diego Alves', 'Elisa Rocha']

const stack = (props: { alignRight?: boolean } = {}) => (
  <AvatarStack aria-label="Interviewers" {...props}>
    {people.map((name) => (
      <Avatar key={name} alt={name} size="md" />
    ))}
  </AvatarStack>
)

// Distância entre a borda de um avatar e a do vizinho, na tela. Negativa quando um cobre o outro.
const gapsBetween = (group: HTMLElement) => {
  const boxes = [...group.querySelectorAll<HTMLElement>('.avatar-stack__item')].map((item) => item.getBoundingClientRect())
  return boxes.slice(1).map((box, index) => Math.round(Math.abs(box.left - boxes[index].left) - box.width))
}

/** Closed, the avatars overlap. Open, each one gets a small space, so the rings do not touch. */
export const OpenGroupSeparatesTheAvatars: Story = {
  render: () => stack(),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Interviewers' })
    await expect(Math.min(...gapsBetween(group).slice(0, 3))).toBeLessThan(0)
    await userEvent.tab()
    await expect(group).toHaveFocus()
    // --space-xs = 0.5rem = 8px
    await waitFor(() => expect(gapsBetween(group)).toEqual([8, 8, 8, 8]))
  },
}

/** Aligned to the right, the open group has the same space between them. */
export const OpenGroupAlignedRightSeparatesTheAvatars: Story = {
  render: () => stack({ alignRight: true }),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Interviewers' })
    await userEvent.tab()
    await waitFor(() => expect(gapsBetween(group)).toEqual([8, 8, 8, 8]))
  },
}
