import { CircleAlert, CircleCheck, Clock, RefreshCw, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { TextInput } from '../../../components/atoms/TextInput/TextInput.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Table, type SortDirection } from '../../../components/organisms/Table/Table.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const STATUS = {
  paid: <Label variant="success" leadingVisual={CircleCheck}>Paid</Label>,
  pending: <Label variant="warning" leadingVisual={Clock}>Pending</Label>,
  overdue: <Label variant="danger" leadingVisual={CircleAlert}>Overdue</Label>,
}

type Entry = { id: string; name: string; category: string; status: keyof typeof STATUS; amount: number }

const ENTRIES: Entry[] = [
  { id: 'salary', name: 'Salary', category: 'Income', status: 'paid', amount: 9000 },
  { id: 'rent', name: 'Rent', category: 'Housing', status: 'paid', amount: -2400 },
  { id: 'electricity', name: 'Electricity', category: 'Housing', status: 'overdue', amount: -180 },
  { id: 'internet', name: 'Internet', category: 'Services', status: 'pending', amount: -120 },
  { id: 'groceries', name: 'Groceries', category: 'Food', status: 'paid', amount: -650 },
]

type SortKey = 'name' | 'amount'

const compare = (a: Entry, b: Entry, key: SortKey) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0)

/** Ordenar e buscar: a tabela só mostra, quem usa guarda o estado e ordena. */
function SortDemo() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'amount', direction: 'ascending' })

  const found = ENTRIES.filter((entry) => `${entry.name} ${entry.category}`.toLowerCase().includes(query.trim().toLowerCase()))
  const rows =
    sort.direction === 'none' ? found : [...found].sort((a, b) => (sort.direction === 'ascending' ? 1 : -1) * compare(a, b, sort.key))

  const header = (key: SortKey) => ({
    sortDirection: sort.key === key ? sort.direction : ('none' as const),
    onSort: () =>
      setSort({
        key,
        direction: sort.key !== key || sort.direction === 'none' ? 'ascending' : sort.direction === 'ascending' ? 'descending' : 'none',
      }),
  })

  return (
    <Table.Container>
      <Table.Toolbar>
        <TextInput
          type="search"
          aria-label="Search transactions"
          placeholder="Search transactions"
          leadingVisual={Search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </Table.Toolbar>
      <Table aria-label="Transactions, sortable">
        <Table.Head>
          <Table.Row>
            <Table.Header {...header('name')}>Description</Table.Header>
            <Table.Header>Category</Table.Header>
            <Table.Header {...header('amount')} align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell tone="secondary">{entry.category}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
            </Table.Row>
          ))}
          {rows.length === 0 && (
            <Table.Empty columns={3}>
              <Blankslate size="sm">
                <Blankslate.Heading as="h3">No transactions found</Blankslate.Heading>
                <Blankslate.Description>Try another word, or clear the search.</Blankslate.Description>
                <Blankslate.PrimaryAction onClick={() => setQuery('')}>Clear search</Blankslate.PrimaryAction>
              </Blankslate>
            </Table.Empty>
          )}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}

/** Marcar linhas troca a barra de cima pelas ações em lote. */
function SelectionDemo() {
  const [entries, setEntries] = useState(ENTRIES)
  const [selected, setSelected] = useState<string[]>([])
  const marked = entries.filter((entry) => selected.includes(entry.id)).length
  const remove = () => {
    setEntries((list) => list.filter((entry) => !selected.includes(entry.id)))
    setSelected([])
  }

  return (
    <Table.Container>
      {selected.length > 0 && (
        <Table.BatchActions count={selected.length} onCancel={() => setSelected([])}>
          <Button size="sm" variant="danger" leadingVisual={Trash2} onClick={remove}>
            Delete
          </Button>
        </Table.BatchActions>
      )}
      <Table aria-label="Transactions, selectable">
        <Table.Head>
          <Table.Row>
            <Table.SelectHeader
              aria-label="Select all transactions"
              checked={entries.length > 0 && marked === entries.length}
              indeterminate={marked > 0 && marked < entries.length}
              onChange={(checked) => setSelected(checked ? entries.map((entry) => entry.id) : [])}
            />
            <Table.Header>Description</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {entries.map((entry) => (
            <Table.Row key={entry.id} selected={selected.includes(entry.id)}>
              <Table.SelectCell
                aria-label={`Select ${entry.name}`}
                checked={selected.includes(entry.id)}
                onChange={(checked) => setSelected((list) => (checked ? [...list, entry.id] : list.filter((id) => id !== entry.id)))}
              />
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell>{STATUS[entry.status]}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
            </Table.Row>
          ))}
          {entries.length === 0 && (
            <Table.Empty columns={4}>
              <Blankslate size="sm">
                <Blankslate.Heading as="h3">Nothing left to show</Blankslate.Heading>
                <Blankslate.PrimaryAction onClick={() => setEntries(ENTRIES)}>Restore</Blankslate.PrimaryAction>
              </Blankslate>
            </Table.Empty>
          )}
        </Table.Body>
      </Table>
    </Table.Container>
  )
}

function PaginationDemo() {
  const [page, setPage] = useState(2)
  return (
    <Table.Container>
      <Table aria-label="Transactions, page" size="sm">
        <Table.Head>
          <Table.Row>
            <Table.Header>Description</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {ENTRIES.slice(0, 3).map((entry) => (
            <Table.Row key={entry.id}>
              <Table.Cell rowHeader>{entry.name}</Table.Cell>
              <Table.Cell align="end">{money.format(entry.amount)}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
      <Table.Footer>
        <Pagination currentPage={page} pageCount={5} onPageChange={(_event, next) => setPage(next)} />
      </Table.Footer>
    </Table.Container>
  )
}

function Columns() {
  return (
    <Table.Container>
      <Table aria-label="Columns" size="sm">
        <Table.Head>
          <Table.Row>
            <Table.Header>Description</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header align="end">Amount</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell rowHeader>Rent</Table.Cell>
            <Table.Cell>{STATUS.paid}</Table.Cell>
            <Table.Cell align="end">R$2,400</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell rowHeader>Internet</Table.Cell>
            <Table.Cell>{STATUS.pending}</Table.Cell>
            <Table.Cell align="end">R$120</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </Table.Container>
  )
}

export function TablesAndListsPage() {
  return (
    <DocsPage title="Tables and lists" description="How to show many records so people can compare, find and act on them">
      <p>
        A table or a list answers questions about a set of records: which one, how many, which is the biggest. The pattern
        decides the form, how people sort, filter and select, and what shows while the data loads, is empty or fails.
      </p>

      <DocsSection id="choosing" title="Table, list or cards">
        <DocsTable
          columns={['Form', 'Use when', 'Example']}
          rows={[
            [c('Table'), 'Records share the same fields and people compare them across rows.', 'Transactions with date, category and amount'],
            [c('List'), 'One main field per record, with an action or a link.', 'A list of accounts to open'],
            [c('Cards'), 'Each record is richer, with text or an image, and people browse more than compare.', 'Savings goals with a progress bar'],
          ]}
        />
        <DocsExample layout="row">
          <ShowcaseItem title="Table" caption="Compare the same fields.">
            <Columns />
          </ShowcaseItem>
          <ShowcaseItem title="List" caption="One field and an action.">
            <ActionList aria-label="Accounts">
              <ActionList.Item>
                Checking
                <ActionList.TrailingVisual>R$4,200</ActionList.TrailingVisual>
              </ActionList.Item>
              <ActionList.Item>
                Savings
                <ActionList.TrailingVisual>R$12,000</ActionList.TrailingVisual>
              </ActionList.Item>
            </ActionList>
          </ShowcaseItem>
          <ShowcaseItem title="Cards" caption="Browse richer records.">
            <Card>
              <Card.Body>
                <Card.Heading>Emergency fund</Card.Heading>
                <Card.Description>R$6,000 of R$10,000 saved.</Card.Description>
              </Card.Body>
            </Card>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="columns" title="Columns and alignment">
        <ul>
          <li>Text aligns to the start. Numbers and currency align to the end, so the digits line up.</li>
          <li>Give each row a name with {c('rowHeader')}, so a screen reader can say which row a value belongs to.</li>
          <li>Put the most important column first, and the action column last.</li>
          <li>Show a status with a {c('Label')}, not with color alone.</li>
          <li>Past about six columns, move the detail to a page for the row.</li>
        </ul>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Amounts aligned to the end.">
            <Columns />
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="Amounts aligned to the start: digits do not line up.">
            <Table.Container>
              <Table aria-label="Misaligned" size="sm">
                <Table.Head>
                  <Table.Row>
                    <Table.Header>Description</Table.Header>
                    <Table.Header>Amount</Table.Header>
                  </Table.Row>
                </Table.Head>
                <Table.Body>
                  <Table.Row>
                    <Table.Cell rowHeader>Rent</Table.Cell>
                    <Table.Cell>R$2,400</Table.Cell>
                  </Table.Row>
                  <Table.Row>
                    <Table.Cell rowHeader>Internet</Table.Cell>
                    <Table.Cell>R$120</Table.Cell>
                  </Table.Row>
                </Table.Body>
              </Table>
            </Table.Container>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="sorting-filtering" title="Sorting and filtering">
        <ul>
          <li>A sortable column title is a button. The table shows the state with an icon and tells assistive technology with {c('aria-sort')}.</li>
          <li>Sort by one column at a time. The first activation sorts ascending, the second descending, the third clears it.</li>
          <li>Put the search above the table. Keep the sort while the search changes.</li>
          <li>When the search matches nothing, explain it inside the table. See <Link inline to="/patterns/empty-states">Empty states</Link>.</li>
        </ul>
        <DocsExample>
          <SortDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="pagination" title="Pagination or incremental loading">
        <DocsTable
          columns={['Use', 'When']}
          rows={[
            [c('Pagination'), 'People return to a place in the list, like page 3 of the transactions, or need to know the total.'],
            ['Load more', 'A feed that people read from the top and rarely revisit.'],
          ]}
        />
        <ul>
          <li>Keep the page size stable, so a position means the same thing every time.</li>
          <li>Return to the first page when the search or the filter changes.</li>
          <li>Put the pagination in {c('Table.Footer')}, below the rows.</li>
        </ul>
        <DocsExample>
          <PaginationDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="selection" title="Selection and bulk actions">
        <ul>
          <li>The header checkbox selects every row of the page. It is mixed (indeterminate) when only some are selected.</li>
          <li>While rows are selected, the bar above the table shows how many, and the actions that apply to them.</li>
          <li>An action that destroys data needs a confirmation, or an undo. See <Link inline to="/scenario-patterns/delete">Delete</Link>.</li>
          <li>Selection is not the same as opening a row. A row that opens a page needs a link in its first cell.</li>
        </ul>
        <DocsExample>
          <SelectionDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="states" title="Loading, empty and error">
        <DocsSubsection id="loading" title="Loading">
          <p>
            Keep the column headers and show {c('Table.Loading')} in place of the rows. Set {c('aria-busy')} on the table, and
            announce the end of the loading in a region around it.
          </p>
          <DocsExample>
            <Table.Container>
              <Table aria-label="Loading transactions" aria-busy="true" size="sm">
                <Table.Head>
                  <Table.Row>
                    <Table.Header>Description</Table.Header>
                    <Table.Header>Category</Table.Header>
                    <Table.Header align="end">Amount</Table.Header>
                  </Table.Row>
                </Table.Head>
                <Table.Body>
                  <Table.Loading columns={3} rows={3} />
                </Table.Body>
              </Table>
            </Table.Container>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="empty" title="Empty">
          <p>
            Put a Blankslate in {c('Table.Empty')} that says why there is nothing and what to do. The kinds and the writing
            rules are in <Link inline to="/patterns/empty-states">Empty states</Link>.
          </p>
        </DocsSubsection>
        <DocsSubsection id="error" title="Error">
          <p>
            If the rows could not load, say so above the table with a retry. Keep the headers, so the layout does not jump
            when the retry works.
          </p>
          <DocsExample>
            <div style={{ display: 'grid', gap: '0.75rem', width: '100%' }}>
              <Banner variant="critical">
                <Banner.Title as="h4">We could not load your transactions</Banner.Title>
                <Banner.Description>Check your connection and try again.</Banner.Description>
                <Banner.PrimaryAction leadingVisual={RefreshCw}>Try again</Banner.PrimaryAction>
              </Banner>
              <Table.Container>
                <Table aria-label="Transactions, not loaded" size="sm">
                  <Table.Head>
                    <Table.Row>
                      <Table.Header>Description</Table.Header>
                      <Table.Header>Category</Table.Header>
                      <Table.Header align="end">Amount</Table.Header>
                    </Table.Row>
                  </Table.Head>
                  <Table.Body>
                    <Table.Empty columns={3}>
                      <Blankslate size="sm">
                        <Blankslate.Heading as="h5">No data to show</Blankslate.Heading>
                      </Blankslate>
                    </Table.Empty>
                  </Table.Body>
                </Table>
              </Table.Container>
            </div>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="small-screens" title="Small screens">
        <ul>
          <li>Below 40rem of width, a table becomes a list of cards. Each cell shows its column title above the value.</li>
          <li>The sort buttons are hidden in the card view. If sorting matters on a phone, offer another way to choose the order, like a select above the list.</li>
          <li>The first column becomes the title of the card, so make it the one that names the record.</li>
          <li>Select, search and pagination keep working. Test the card view with the real data before you ship.</li>
        </ul>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Every table has a name, with {c('aria-label')} or {c('aria-labelledby')}.</li>
          <li>Use a real table for tabular data, and never a table for layout.</li>
          <li>Sort state is exposed with {c('aria-sort')}. The sort buttons and the checkboxes work with the keyboard.</li>
          <li>The count of selected rows is announced when it changes. It is a status region in the bar.</li>
          <li>A wide table scrolls on its own, and the scrolling area can be focused, so the keyboard can reach it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link inline to="/components/table">Table</Link>, with its toolbar, batch actions, footer and states.</li>
          <li><Link inline to="/components/pagination">Pagination</Link>, for the footer.</li>
          <li><Link inline to="/components/blankslate">Blankslate</Link>, for the empty state.</li>
          <li><Link inline to="/components/banner">Banner</Link>, for a failed load.</li>
          <li><Link inline to="/components/card">Card</Link>, for cards. A list is an {c('ActionList')}.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
