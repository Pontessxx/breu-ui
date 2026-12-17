import type { Meta, StoryObj } from '@storybook/react-vite'
import { CircleCheck, Clock } from 'lucide-react'
import { Label } from '../../atoms/Label/Label.tsx'
import { Table } from './Table.tsx'

const meta = { title: 'Organisms/Table', component: Table, tags: ['autodocs'], args: { 'aria-label': 'Transactions' } } satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Table.Container>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Header sortDirection="ascending" onSort={() => {}}>
              Description
            </Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell rowHeader>Internet</Table.Cell>
            <Table.Cell>
              <Label variant="warning" leadingVisual={Clock}>
                Pending
              </Label>
            </Table.Cell>
            <Table.Cell align="end">R$120</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell rowHeader>Rent</Table.Cell>
            <Table.Cell>
              <Label variant="success" leadingVisual={CircleCheck}>
                Paid
              </Label>
            </Table.Cell>
            <Table.Cell align="end">R$2,400</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </Table.Container>
  ),
}
