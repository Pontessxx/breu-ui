import { Plus, Receipt } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Table } from '../../../components/organisms/Table/Table.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { exampleParts } from '../exampleSource.ts'
import { ExpensesFromData } from './ExpensesFromData.tsx'
import fromDataSource from './ExpensesFromData.tsx?raw'
import { FormattedExpenses } from './FormattedExpenses.tsx'
import formattedSource from './FormattedExpenses.tsx?raw'
import { LoadedExpenses } from './LoadedExpenses.tsx'
import loadedSource from './LoadedExpenses.tsx?raw'
import { SelectableExpenses } from './SelectableExpenses.tsx'
import selectableSource from './SelectableExpenses.tsx?raw'
import { SortableExpenses } from './SortableExpenses.tsx'
import sortableSource from './SortableExpenses.tsx?raw'
import { TransactionsDemo } from './TransactionsDemo.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Table } from './components/organisms/Table/Table.tsx'"
const full = { width: '100%' } as const

const basic = (size: 'xs' | 'md') => (
  <Table.Container>
    <Table aria-label={`Expenses, ${size}`} size={size}>
      <Table.Head>
        <Table.Row>
          <Table.Header>Description</Table.Header>
          <Table.Header align="end">Amount</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell rowHeader>Rent</Table.Cell>
          <Table.Cell align="end">R$2,400</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell rowHeader>Internet</Table.Cell>
          <Table.Cell align="end">R$120</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  </Table.Container>
)

export function TableOverviewPage() {
  return (
    <ComponentPage
      name="Table"
      slug="table"
      description="Table shows records in rows and columns, to compare, sort and act on them"
      status="Experimental"
      source="src/components/organisms/Table"
      storybookId="organisms-table"
    >
      <p>Use it for records with the same fields, that people compare or act on.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample imports={[IMPORT]} name="Expenses" code={`<Table.Container>
  <Table aria-label="Expenses">
    <Table.Head>
      <Table.Row>
        <Table.Header>Description</Table.Header>
        <Table.Header align="end">Amount</Table.Header>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell rowHeader>Rent</Table.Cell>
        <Table.Cell align="end">R$2,400</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</Table.Container>`}>
            <div style={full}>{basic('md')}</div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="data" title="Filling it with data">
          <p>
            The table takes no data prop. Keep your data in an array and turn each item into a {c('Table.Row')} with {c('map')}.
            The {c('key')} is the id of the item, and the cells follow the order of the headers.
          </p>
          <CodeExample {...exampleParts(fromDataSource)}>
            <div style={full}>
              <ExpensesFromData />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="formatting" title="Formatting the values">
          <p>
            Keep raw values in the data, and format them in the cell: {c('Intl')} for money and dates, a {c('Label')} for the
            status, and “—” when there is no value.
          </p>
          <CodeExample {...exampleParts(formattedSource)}>
            <div style={full}>
              <FormattedExpenses />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="server" title="Data from a server">
          <p>
            Show {c('Table.Loading')} until the data arrives. Then show the rows, or {c('Table.Empty')} when the list comes empty.
          </p>
          <CodeExample {...exampleParts(loadedSource)}>
            <div style={full}>
              <LoadedExpenses />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sorting" title="Sorting">
          <p>
            {c('onSort')} makes the title a button. The table only shows the direction: you keep it in the state and sort the
            array before the {c('map')}.
          </p>
          <CodeExample {...exampleParts(sortableSource)}>
            <div style={full}>
              <SortableExpenses />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="selection" title="Selection">
          <p>
            Keep the ids of the selected rows in the state. While there are any, {c('Table.BatchActions')} takes the place of
            the toolbar.
          </p>
          <CodeExample {...exampleParts(selectableSource)}>
            <div style={full}>
              <SelectableExpenses />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="full" title="Full example">
          <p>
            Search, sorting, selection, batch actions, pagination and the empty state. The table draws them; your code keeps
            the state and sorts the rows.
          </p>
          <CodeExample imports={[IMPORT]} name="Transactions" code={`<Table.Container>
  {selected.length === 0 ? (
    <Table.Toolbar>…</Table.Toolbar>
  ) : (
    <Table.BatchActions count={selected.length} onCancel={clear}>…</Table.BatchActions>
  )}
  <Table aria-label="Transactions">
    <Table.Head>
      <Table.Row>
        <Table.SelectHeader checked={all} indeterminate={some} onChange={selectAll} aria-label="Select all" />
        <Table.Header sortDirection={direction} onSort={sortByName}>Description</Table.Header>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row selected={isSelected}>
        <Table.SelectCell checked={isSelected} onChange={toggle} aria-label="Select Rent" />
        <Table.Cell rowHeader>Rent</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
  <Table.Footer>
    <Pagination currentPage={page} pageCount={pages} onPageChange={(_, next) => setPage(next)} />
  </Table.Footer>
</Table.Container>`}>
            <div style={full}>
              <TransactionsDemo />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <p>
            {c('xs')} 1.5rem, {c('sm')} 2rem, {c('md')} 2.5rem (default), {c('lg')} 3rem and {c('xl')} 4rem per row.
          </p>
          <CodeExample imports={[IMPORT]} name="CompactTable" code={`<Table size="xs" aria-label="Expenses">…</Table>`}>
            <div style={full}>{basic('xs')}</div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="small" title="Small screens">
          <p>
            Below 40rem of width, each row becomes a card: the first cell is the title, and each value shows its column title
            above it. Data never scrolls sideways. {c('responsive={false}')} keeps the table and lets it scroll. Narrow the
            window to see the examples on this page change.
          </p>
        </DocsSubsection>

        <DocsSubsection id="loading" title="Loading">
          <p>Skeleton rows hold the place while the data comes.</p>
          <CodeExample imports={[IMPORT]} name="LoadingTable" code={`<Table aria-label="Transactions" aria-busy>
  <Table.Body>
    <Table.Loading columns={3} rows={3} />
  </Table.Body>
</Table>`}>
            <div style={full}>
              <Table.Container>
                <Table aria-label="Loading transactions" aria-busy>
                  <Table.Head>
                    <Table.Row>
                      <Table.Header>Description</Table.Header>
                      <Table.Header>Category</Table.Header>
                      <Table.Header>Status</Table.Header>
                    </Table.Row>
                  </Table.Head>
                  <Table.Body>
                    <Table.Loading columns={3} rows={3} />
                  </Table.Body>
                </Table>
              </Table.Container>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="empty" title="Empty">
          <p>
            With no rows, {c('Table.Empty')} holds a Blankslate that says why and what to do. The column headers stay, so
            people know what will show there.
          </p>
          <CodeExample imports={["import { Plus, Receipt } from 'lucide-react'", "import { Blankslate } from './components/molecules/Blankslate/Blankslate.tsx'", IMPORT]} name="EmptyTable" code={`<Table.Container>
  <Table aria-label="Transactions">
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
          <Blankslate.Visual>
            <Receipt />
          </Blankslate.Visual>
          <Blankslate.Heading as="h3">No transactions yet</Blankslate.Heading>
          <Blankslate.Description>Add the first one to start tracking.</Blankslate.Description>
          <Blankslate.PrimaryAction leadingVisual={Plus}>New entry</Blankslate.PrimaryAction>
        </Blankslate>
      </Table.Empty>
    </Table.Body>
  </Table>
</Table.Container>`}>
            <div style={full}>
              <Table.Container>
                <Table aria-label="Empty transactions">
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
                        <Blankslate.Visual>
                          <Receipt />
                        </Blankslate.Visual>
                        <Blankslate.Heading as="h3">No transactions yet</Blankslate.Heading>
                        <Blankslate.Description>Add the first one to start tracking.</Blankslate.Description>
                        <Blankslate.PrimaryAction leadingVisual={Plus}>New entry</Blankslate.PrimaryAction>
                      </Blankslate>
                    </Table.Empty>
                  </Table.Body>
                </Table>
              </Table.Container>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), c("'xs' | 'sm' | 'md' | 'lg' | 'xl'"), c('md'), 'Table. Row height.'],
            [c('responsive'), c('boolean'), c('true'), 'Table. Rows become cards in a narrow space.'],
            [c('align'), c("'start' | 'end'"), c('start'), 'Header and Cell. end for numbers.'],
            [c('onSort'), c('() => void'), '–', 'Header. Makes it sortable.'],
            [c('sortDirection'), c("'ascending' | 'descending' | 'none'"), c('none'), 'Header.'],
            [c('tone'), c("'default' | 'secondary' | 'muted'"), c('default'), 'Cell. Text color.'],
            [c('rowHeader'), c('boolean'), c('false'), 'Cell. Names the row.'],
            [c('selected'), c('boolean'), '–', 'Row.'],
            [c('count'), c('number'), 'Required', 'BatchActions. 0 hides the bar.'],
            [c('onCancel'), c('() => void'), 'Required', 'BatchActions. Clear the selection here.'],
            [c('checked'), c('boolean'), 'Required', 'SelectHeader and SelectCell.'],
            [c('indeterminate'), c('boolean'), c('false'), 'SelectHeader. Only some rows are selected.'],
            [c('onChange'), c('(checked: boolean) => void'), 'Required', 'SelectHeader and SelectCell.'],
            [c('columns'), c('number'), 'Required', 'Loading and Empty. How many columns the table has.'],
            [c('rows'), c('number'), c('5'), 'Loading. How many placeholder rows.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
