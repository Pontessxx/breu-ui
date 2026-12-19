import { CircleAlert, CircleCheck, Clock, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../../components/molecules/ActionMenu/ActionMenu.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { Table, type SortDirection } from '../../../components/organisms/Table/Table.tsx'

const STATUS = {
  paid: <Label variant="success" leadingVisual={CircleCheck}>Paid</Label>,
  pending: <Label variant="warning" leadingVisual={Clock}>Pending</Label>,
  overdue: <Label variant="danger" leadingVisual={CircleAlert}>Overdue</Label>,
}

const ENTRIES = [
  { name: 'Salary', category: 'Income', status: 'paid', day: '2026-12-05', amount: 9000 },
  { name: 'Rent', category: 'Housing', status: 'paid', day: '2026-12-10', amount: -2400 },
  { name: 'Electricity', category: 'Housing', status: 'overdue', day: '2026-12-12', amount: -180 },
  { name: 'Internet', category: 'Services', status: 'pending', day: '2026-12-18', amount: -120 },
  { name: 'Groceries', category: 'Food', status: 'paid', day: '2026-12-14', amount: -650 },
  { name: 'Freelance', category: 'Income', status: 'pending', day: '2026-12-22', amount: 1500 },
] as const

const PAGE_SIZE = 4
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' })

type Sort = { key: 'name' | 'day' | 'amount'; direction: SortDirection }

/** The sorting, the search, the selection and the page belong to whoever uses the table. */
export function TransactionsDemo() {
  const [entries, setEntries] = useState<(typeof ENTRIES)[number][]>([...ENTRIES])
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>({ key: 'day', direction: 'descending' })
  const [selected, setSelected] = useState<string[]>([])
  const [page, setPage] = useState(1)

  const found = entries.filter((entry) => `${entry.name} ${entry.category}`.toLowerCase().includes(query.trim().toLowerCase()))
  const sorted =
    sort.direction === 'none'
      ? found
      : [...found].sort((a, b) => {
          const order = a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0
          return sort.direction === 'ascending' ? order : -order
        })
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const current = Math.min(page, pageCount)
  const rows = sorted.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
  const marked = rows.filter((entry) => selected.includes(entry.name)).length

  const header = (key: Sort['key']) => ({
    sortDirection: sort.key === key ? sort.direction : ('none' as const),
    onSort: () => {
      const next: SortDirection = sort.key !== key || sort.direction === 'none' ? 'ascending' : sort.direction === 'ascending' ? 'descending' : 'none'
      setSort({ key, direction: next })
    },
  })
  const remove = (names: string[]) => {
    setEntries((list) => list.filter((entry) => !names.includes(entry.name)))
    setSelected((list) => list.filter((name) => !names.includes(name)))
  }

  return (
    <Table.Container>
      {selected.length === 0 ? (
        <Table.Toolbar>
          <TextInput
            type="search"
            aria-label="Search transactions"
            placeholder="Search transactions"
            leadingVisual={Search}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
          />
          {entries.length < ENTRIES.length ? (
            <Button size="sm" onClick={() => setEntries([...ENTRIES])}>
              Restore
            </Button>
          ) : (
            <Button size="sm" variant="primary" leadingVisual={Plus}>
              New entry
            </Button>
          )}
        </Table.Toolbar>
      ) : (
        <Table.BatchActions count={selected.length} onCancel={() => setSelected([])}>
          <Button size="sm" variant="danger" leadingVisual={Trash2} onClick={() => remove(selected)}>
            Delete
          </Button>
        </Table.BatchActions>
      )}

      <Table aria-label="Transactions">
        <Table.Head>
          <Table.Row>
            <Table.SelectHeader
              aria-label="Select all on this page"
              checked={rows.length > 0 && marked === rows.length}
              indeterminate={marked > 0 && marked < rows.length}
              onChange={(checked) => {
                const names = rows.map((entry) => entry.name as string)
                setSelected((list) => (checked ? [...new Set([...list, ...names])] : list.filter((name) => !names.includes(name))))
              }}
            />
            <Table.Header {...header('name')}>Description</Table.Header>
            <Table.Header>Category</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header {...header('day')}>Due date</Table.Header>
            <Table.Header {...header('amount')} align="end">
              Amount
            </Table.Header>
            <Table.Header aria-label="Actions" />
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map((entry) => (
            <Table.Row key={entry.name} selected={selected.includes(entry.name)}>
              <Table.SelectCell
                aria-label={`Select ${entry.name}`}
                checked={selected.includes(entry.name)}
                onChange={(checked) => setSelected((list) => (checked ? [...list, entry.name] : list.filter((name) => name !== entry.name)))}
              />
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell tone="secondary">{entry.category}</Table.Cell>
              <Table.Cell>{STATUS[entry.status]}</Table.Cell>
              <Table.Cell tone="muted">{date.format(new Date(entry.day))}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
              <Table.Cell align="end">
                <ActionMenu>
                  <ActionMenu.Anchor>
                    <IconButton icon={MoreHorizontal} variant="ghost" size="sm" aria-label={`Actions for ${entry.name}`} />
                  </ActionMenu.Anchor>
                  <ActionMenu.Overlay>
                    <ActionList>
                      <ActionList.Item onSelect={() => remove([entry.name])}>Delete</ActionList.Item>
                    </ActionList>
                  </ActionMenu.Overlay>
                </ActionMenu>
              </Table.Cell>
            </Table.Row>
          ))}
          {rows.length === 0 && (
            <Table.Empty columns={7}>
              <Blankslate size="sm">
                <Blankslate.Heading as="h3">No transactions found</Blankslate.Heading>
                <Blankslate.Description>Try another word, or clear the search.</Blankslate.Description>
                <Blankslate.PrimaryAction onClick={() => setQuery('')}>Clear search</Blankslate.PrimaryAction>
              </Blankslate>
            </Table.Empty>
          )}
        </Table.Body>
      </Table>

      {pageCount > 1 && (
        <Table.Footer>
          <Pagination currentPage={current} pageCount={pageCount} onPageChange={(_, next) => setPage(next)} />
        </Table.Footer>
      )}
    </Table.Container>
  )
}
