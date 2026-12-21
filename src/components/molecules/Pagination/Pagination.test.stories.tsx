import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Pagination } from './Pagination.tsx'

const meta = {
  title: 'Tests/Pagination',
  component: Pagination,
  args: { currentPage: 5, pageCount: 10, onPageChange: fn() },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const SaysWhichPageWasChosen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Page 7' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 7)
    await userEvent.click(canvas.getByRole('button', { name: 'Previous page' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 4)
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(expect.anything(), 6)
    await expect(canvas.getByRole('button', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page')
  },
}

export const WithUrlsThePagesAreLinks: Story = {
  args: { currentPage: 1, hrefBuilder: (page) => `#page-${page}` },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Page 2' })).toHaveAttribute('href', '#page-2')
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled()
  },
}

export const WithoutNeighborsItHasTwoGaps: Story = {
  args: { surroundingPageCount: 0 },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('…')).toHaveLength(2)
  },
}
