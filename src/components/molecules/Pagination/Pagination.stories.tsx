import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Pagination } from './Pagination.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'showPages'),
    inCategory('State', 'currentPage', 'pageCount'),
    inCategory('Behavior', 'onPageChange', 'marginPageCount', 'surroundingPageCount', 'hrefBuilder'),
    inCategory('Accessibility', 'aria-label'),
    noControl('onPageChange', 'hrefBuilder'),
  ),
  args: { pageCount: 10, currentPage: 2 },
  // Controlada: a página atual é do estado, como no uso real.
  render: (args) => <Controlled {...args} />,
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

function Controlled(args: React.ComponentProps<typeof Pagination>) {
  const [page, setPage] = useState(args.currentPage)
  return <Pagination {...args} currentPage={page} onPageChange={(_event, next) => setPage(next)} />
}

export const Default: Story = {}
export const InTheMiddle: Story = { args: { pageCount: 20, currentPage: 10 } }
export const MoreMarginPages: Story = { args: { pageCount: 15, currentPage: 9, marginPageCount: 4 } }
export const MoreSurroundingPages: Story = { args: { pageCount: 15, currentPage: 9, surroundingPageCount: 4 } }
export const PreviousAndNextOnly: Story = { args: { showPages: false } }
export const FewPages: Story = { args: { pageCount: 5, currentPage: 1 } }
export const Links: Story = {
  args: { hrefBuilder: (page: number) => `?page=${page}` },
  render: (args) => <Pagination {...args} onPageChange={(event) => event.preventDefault()} />,
}
