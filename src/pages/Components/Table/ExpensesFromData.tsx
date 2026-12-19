import { Table } from '../../../components/organisms/Table/Table.tsx'

const entries = [
  { id: 1, name: 'Rent', category: 'Housing', amount: 'R$2,400' },
  { id: 2, name: 'Groceries', category: 'Food', amount: 'R$650' },
  { id: 3, name: 'Internet', category: 'Services', amount: 'R$120' },
]

export function ExpensesFromData() {
  return (
    <Table.Container>
      <Table aria-label="Expenses from data">
        <Table.Head>
          <Table.Row>
            <Table.Header>Description</Table.Header>
            <Table.Header>Category</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {entries.map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell tone="secondary">{entry.category}</Table.Cell>
              <Table.Cell align="end">{entry.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}
