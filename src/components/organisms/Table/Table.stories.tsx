import type { Meta, StoryObj } from '@storybook/react-vite'
import { CircleCheck, Clock, Plus, Receipt } from 'lucide-react'
import { Label } from '../../atoms/Label/Label.tsx'
import { Blankslate } from '../../molecules/Blankslate/Blankslate.tsx'
import { Table } from './Table.tsx'
import { ExpensesFromData } from '../../../pages/Components/Table/ExpensesFromData.tsx'
import fromDataSource from '../../../pages/Components/Table/ExpensesFromData.tsx?raw'
import { FormattedExpenses } from '../../../pages/Components/Table/FormattedExpenses.tsx'
import formattedSource from '../../../pages/Components/Table/FormattedExpenses.tsx?raw'
import { LoadedExpenses } from '../../../pages/Components/Table/LoadedExpenses.tsx'
import loadedSource from '../../../pages/Components/Table/LoadedExpenses.tsx?raw'
import { SelectableExpenses } from '../../../pages/Components/Table/SelectableExpenses.tsx'
import selectableSource from '../../../pages/Components/Table/SelectableExpenses.tsx?raw'
import { SortableExpenses } from '../../../pages/Components/Table/SortableExpenses.tsx'
import sortableSource from '../../../pages/Components/Table/SortableExpenses.tsx?raw'
import { TransactionsDemo } from '../../../pages/Components/Table/TransactionsDemo.tsx'
import transactionsSource from '../../../pages/Components/Table/TransactionsDemo.tsx?raw'
import { argTypes, inCategory } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
Shows records in rows and columns, to compare, sort and act on them. For a list with no columns to compare, use a list.

**How it is filled:** the table takes no data prop. Keep your data in an array and turn each item into a \`Table.Row\`
with \`map\`. Searching, sorting, selecting and paging happen in your code, on that array, before the \`map\`.

**The parts**

- \`Table.Container\`: the frame around everything.
- \`Table.Toolbar\`: search and actions. \`Table.BatchActions\` takes its place while rows are selected.
- \`Table\`: the table itself, with \`Table.Head\` and \`Table.Body\`.
- \`Table.Row\`: one record, with a \`Table.Cell\` for each \`Table.Header\`.
- \`Table.Loading\` and \`Table.Empty\`: take the place of the rows.
- \`Table.Footer\`: usually the pagination.

**What you have to do**

- Name the table with \`aria-label\` or \`aria-labelledby\`.
- Set \`rowHeader\` on the cell that names the row.
- Align numbers with \`align="end"\`, in the header and in the cells.
- Name each checkbox and menu with its row, like "Select Rent".
`

const meta = {
  title: 'Organisms/Table',
  component: Table,
  subcomponents: {
    'Table.Header': Table.Header,
    'Table.Row': Table.Row,
    'Table.Cell': Table.Cell,
    'Table.SelectHeader': Table.SelectHeader,
    'Table.SelectCell': Table.SelectCell,
    'Table.BatchActions': Table.BatchActions,
    'Table.Loading': Table.Loading,
    'Table.Empty': Table.Empty,
  },
  tags: ['autodocs'],
  parameters: { docs: { description: { component: description } } },
  argTypes: argTypes(
    inCategory('Accessibility', 'aria-label'),
    inCategory('Appearance', 'size', 'responsive'),
  ),
  args: { 'aria-label': 'Transactions' },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

/** O código que aparece embaixo do exemplo. */
const showCode = (code: string) => ({ docs: { source: { code, language: 'tsx' } } })

const head = (
  <Table.Head>
    <Table.Row>
      <Table.Header>Description</Table.Header>
      <Table.Header>Status</Table.Header>
      <Table.Header align="end">Amount</Table.Header>
    </Table.Row>
  </Table.Head>
)

const body = (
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
)

const defaultCode = `<Table.Container>
  <Table aria-label="Transactions">
    <Table.Head>
      <Table.Row>
        <Table.Header>Description</Table.Header>
        <Table.Header>Status</Table.Header>
        <Table.Header align="end">Amount</Table.Header>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell rowHeader>Internet</Table.Cell>
        <Table.Cell>
          <Label variant="warning" leadingVisual={Clock}>Pending</Label>
        </Table.Cell>
        <Table.Cell align="end">R$120</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell rowHeader>Rent</Table.Cell>
        <Table.Cell>
          <Label variant="success" leadingVisual={CircleCheck}>Paid</Label>
        </Table.Cell>
        <Table.Cell align="end">R$2,400</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</Table.Container>`

/** The structure, with the rows written by hand. */
export const Default: Story = {
  parameters: showCode(defaultCode),
  render: (args) => (
    <Table.Container>
      <Table {...args}>
        {head}
        {body}
      </Table>
    </Table.Container>
  ),
}

/**
 * The usual way to fill it. The data is an array, and `map` turns each item into a row. The `key` is the id of the
 * item, and the cells follow the order of the headers.
 */
export const FilledFromData: Story = {
  parameters: showFile(fromDataSource, true),
  render: () => <ExpensesFromData />,
}

/**
 * Keep raw values in the data, and format them in the cell: `Intl` for money and dates, a `Label` for the status, and
 * "—" when there is no value.
 */
export const FormattedValues: Story = {
  parameters: showFile(formattedSource, true),
  render: () => <FormattedExpenses />,
}

/**
 * Data that comes from a server. Show `Table.Loading` until it arrives, then the rows, or `Table.Empty` when the list
 * comes empty. Press "Load again" to see it.
 */
export const DataFromAServer: Story = {
  parameters: showFile(loadedSource, true),
  render: () => <LoadedExpenses />,
}

/**
 * `onSort` makes the title a button. The table only shows the direction: you keep it in the state and sort the array
 * before the `map`.
 */
export const Sorting: Story = {
  parameters: showFile(sortableSource),
  render: () => <SortableExpenses />,
}

/**
 * Keep the ids of the selected rows in the state. While there are any, `Table.BatchActions` takes the place of the
 * toolbar.
 */
export const Selection: Story = {
  parameters: showFile(selectableSource),
  render: () => <SelectableExpenses />,
}

/** Everything together: search, sorting, selection, batch actions, a menu in each row, pagination and the empty state. */
export const FullExample: Story = {
  parameters: showFile(transactionsSource),
  render: () => <TransactionsDemo />,
}

/** `size` sets the height of the rows: 1.5, 2, 2.5 (`md`, the default), 3 and 4rem. */
export const Sizes: Story = {
  parameters: {
    controls: { disable: true },
    ...showCode(
      ['xs', 'sm', 'md', 'lg', 'xl'].map((size) => `<Table size="${size}" aria-label="Transactions">…</Table>`).join('\n'),
    ),
  },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-xl)' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Table.Container key={size}>
          <Table size={size} aria-label={`Transactions, ${size}`}>
            <Table.Head>
              <Table.Row>
                <Table.Header>Size {size}</Table.Header>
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
        </Table.Container>
      ))}
    </div>
  ),
}

/**
 * In less than 40rem of width, each row becomes a card: the first cell is the title, and each value shows the title of
 * its column. There is nothing to turn on. The header is hidden, so offer another way to sort.
 */
export const SmallScreens: Story = {
  args: { 'aria-label': 'Transactions as cards' },
  parameters: showCode(defaultCode),
  render: (args) => (
    <div style={{ maxWidth: '22rem' }}>
      <Table.Container>
        <Table {...args}>
          {head}
          {body}
        </Table>
      </Table.Container>
    </div>
  ),
}

/** With `responsive={false}`, the table stays a table in little space, and scrolls sideways when it does not fit. */
export const NotResponsive: Story = {
  args: { 'aria-label': 'Transactions that scroll', responsive: false },
  parameters: showCode('<Table responsive={false} aria-label="Transactions">…</Table>'),
  render: (args) => (
    <div style={{ maxWidth: '16rem' }}>
      <Table.Container>
        <Table {...args}>
          {head}
          {body}
        </Table>
      </Table.Container>
    </div>
  ),
}

/** Placeholder rows hold the place while the data comes. `aria-busy` tells screen readers to wait. */
export const Loading: Story = {
  args: { 'aria-label': 'Loading transactions', 'aria-busy': true },
  parameters: showCode(`<Table aria-label="Transactions" aria-busy>
  <Table.Head>…</Table.Head>
  <Table.Body>
    <Table.Loading columns={3} rows={3} />
  </Table.Body>
</Table>`),
  render: (args) => (
    <Table.Container>
      <Table {...args}>
        {head}
        <Table.Body>
          <Table.Loading columns={3} rows={3} />
        </Table.Body>
      </Table>
    </Table.Container>
  ),
}

/** With no rows, a `Blankslate` says why and what to do. The headers stay, so people know what will show there. */
export const Empty: Story = {
  args: { 'aria-label': 'Empty transactions' },
  parameters: showCode(`<Table aria-label="Transactions">
  <Table.Head>…</Table.Head>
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
</Table>`),
  render: (args) => (
    <Table.Container>
      <Table {...args}>
        {head}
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
  ),
}
