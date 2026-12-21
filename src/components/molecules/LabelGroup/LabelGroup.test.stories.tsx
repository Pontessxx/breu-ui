import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor } from 'storybook/test'
import { Label } from '../../atoms/Label/Label.tsx'
import { LabelGroup } from './LabelGroup.tsx'

const meta = {
  title: 'Tests/LabelGroup',
  component: LabelGroup,
  args: { visibleChildCount: 2, children: ['Housing', 'Food', 'Health', 'Travel'].map((name) => <Label key={name}>{name}</Label>) },
} satisfies Meta<typeof LabelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const InlineShowsTheRestInTheList: Story = {
  args: { overflowStyle: 'inline' },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Travel')).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show +2 more' }))
    await expect(canvas.getByText('Travel')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show less' }))
    await expect(canvas.getByText('Travel')).not.toBeVisible()
  },
}

export const OverlayShowsAllOfThem: Story = {
  play: async ({ canvas, userEvent }) => {
    const opened = () => waitFor(() => expect(screen.getByRole('dialog', { name: 'All labels' })).toBeVisible())
    const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    const more = canvas.getByRole('button', { name: 'Show +2 more' })
    await userEvent.click(more)
    await opened()
    await expect(screen.getByRole('dialog')).toHaveTextContent('HousingFoodHealthTravel')
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await closed()
    await userEvent.click(more)
    await opened()
    await userEvent.keyboard('{Escape}')
    await closed()
  },
}
