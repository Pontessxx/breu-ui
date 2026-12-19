import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Table } from '../../../components/organisms/Table/Table.tsx'

const initialEntries = [
  { id: 1, name: 'Rent', status: 'Pending' },
  { id: 2, name: 'Groceries', status: 'Pending' },
  { id: 3, name: 'Internet', status: 'Pending' },
]

export function SelectableExpenses() {
  const [entries, setEntries] = useState(initialEntries)
  const [selected, setSelected] = useState<number[]>([])

  const toggle = (id: number, checked: boolean) =>
    setSelected(checked ? [...selected, id] : selected.filter((other) => other !== id))

  const markAsPaid = () => {
    setEntries(
      entries.map((entry) => (selected.includes(entry.id) ? { ...entry, status: 'Paid' } : entry)),
    )
    setSelected([])
  }

  return (
    <Table.Container>
      {selected.length === 0 ? (
        <Table.Toolbar>Select the expenses you have paid</Table.Toolbar>
      ) : (
        <Table.BatchActions count={selected.length} onCancel={() => setSelected([])}>
          <Button size="sm" onClick={markAsPaid}>Mark as paid</Button>
        </Table.BatchActions>
      )}
      <Table aria-label="Selectable expenses">
        <Table.Head>
          <Table.Row>
            <Table.SelectHeader
              aria-label="Select all expenses"
              checked={selected.length === entries.length}
              indeterminate={selected.length > 0 && selected.length < entries.length}
              onChange={(checked) => setSelected(checked ? entries.map((entry) => entry.id) : [])}
            />
            <Table.Header>Description</Table.Header>
            <Table.Header>Status</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {entries.map((entry) => (
            <Table.Row key={entry.id} selected={selected.includes(entry.id)}>
              <Table.SelectCell
                aria-label={`Select ${entry.name}`}
                checked={selected.includes(entry.id)}
                onChange={(checked) => toggle(entry.id, checked)}
              />
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell tone="secondary">{entry.status}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}
