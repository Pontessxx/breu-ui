import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { Button } from '../../atoms/Button/Button.tsx'
import { PageHeader } from './PageHeader.tsx'

const meta = {
  title: 'Organisms/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <PageHeader.ParentLink to="/">Accounts</PageHeader.ParentLink>
        <PageHeader.Context>December 2026</PageHeader.Context>
        <PageHeader.Title size="md">Overview</PageHeader.Title>
        <PageHeader.Actions>
          <Button size="sm" variant="primary" leadingVisual={Plus}>
            New entry
          </Button>
        </PageHeader.Actions>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ width: 'min(22rem, 100%)' }}><Story /></div>],
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
