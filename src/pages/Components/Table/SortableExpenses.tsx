import { useState } from 'react'
import { Table } from '../../../components/organisms/Table/Table.tsx'

const entries = [
  { id: 1, name: 'Rent', amount: 2400 },
  { id: 2, name: 'Groceries', amount: 650 },
  { id: 3, name: 'Internet', amount: 120 },
]

type Key = 'name' | 'amount'

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL' })

export function SortableExpenses() {
  const [key, setKey] = useState<Key>('amount')
  const [direction, setDirection] = useState<'ascending' | 'descending'>('descending')

  const rows = [...entries].sort((a, b) => {
    const order = key === 'name' ? a.name.localeCompare(b.name) : a.amount - b.amount
    return direction === 'ascending' ? order : -order
  })

  // The same column again flips the order. Another column starts ascending.
  const sortBy = (next: Key) => {
    setDirection(next === key && direction === 'ascending' ? 'descending' : 'ascending')
    setKey(next)
  }

  return (
    <Table.Container>
      <Table aria-label="Sortable expenses">
        <Table.Head>
          <Table.Row>
            <Table.Header
              sortDirection={key === 'name' ? direction : 'none'}
              onSort={() => sortBy('name')}
            >
              Description
            </Table.Header>
            <Table.Header
              align="end"
              sortDirection={key === 'amount' ? direction : 'none'}
              onSort={() => sortBy('amount')}
            >
              Amount
            </Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}
