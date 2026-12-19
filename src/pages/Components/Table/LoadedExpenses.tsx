import { useEffect, useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { Table } from '../../../components/organisms/Table/Table.tsx'

type Entry = { id: number; name: string; amount: string }

// Stands in for your API: it answers after a second and a half.
function fetchEntries() {
  const data: Entry[] = [
    { id: 1, name: 'Rent', amount: 'R$2,400' },
    { id: 2, name: 'Groceries', amount: 'R$650' },
    { id: 3, name: 'Internet', amount: 'R$120' },
  ]
  return new Promise<Entry[]>((resolve) => setTimeout(() => resolve(data), 1500))
}

export function LoadedExpenses() {
  // `null` while the data has not arrived. An empty array means there is nothing to show.
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [request, setRequest] = useState(1)

  useEffect(() => {
    let current = true
    void fetchEntries().then((data) => {
      if (current) setEntries(data)
    })
    return () => {
      current = false
    }
  }, [request])

  const reload = () => {
    setEntries(null)
    setRequest(request + 1)
  }

  return (
    <Table.Container>
      <Table.Toolbar>
        <Button size="sm" onClick={reload}>Load again</Button>
      </Table.Toolbar>
      <Table aria-label="Loaded expenses" aria-busy={entries === null}>
        <Table.Head>
          <Table.Row>
            <Table.Header>Description</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {entries === null && <Table.Loading columns={2} rows={3} />}
          {entries?.length === 0 && (
            <Table.Empty columns={2}>
              <Blankslate size="sm">
                <Blankslate.Heading as="h3">No expenses yet</Blankslate.Heading>
              </Blankslate>
            </Table.Empty>
          )}
          {entries?.map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell align="end">{entry.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}
