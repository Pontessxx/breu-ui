import { CircleAlert, CircleCheck, Clock } from 'lucide-react'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { Table } from '../../../components/organisms/Table/Table.tsx'

const entries = [
  { id: 1, name: 'Rent', status: 'paid', due: '2026-12-10', amount: 2400 },
  { id: 2, name: 'Electricity', status: 'overdue', due: '2026-12-12', amount: 180.5 },
  { id: 3, name: 'Internet', status: 'pending', due: null, amount: 120 },
] as const

const STATUS = {
  paid: <Label variant="success" leadingVisual={CircleCheck}>Paid</Label>,
  pending: <Label variant="warning" leadingVisual={Clock}>Pending</Label>,
  overdue: <Label variant="danger" leadingVisual={CircleAlert}>Overdue</Label>,
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL' })
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' })

export function FormattedExpenses() {
  return (
    <Table.Container>
      <Table aria-label="Formatted expenses">
        <Table.Head>
          <Table.Row>
            <Table.Header>Description</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Due date</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {entries.map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell>{STATUS[entry.status]}</Table.Cell>
              <Table.Cell tone="muted">{entry.due ? date.format(new Date(entry.due)) : '—'}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}
