import type { MouseEvent as ReactMouseEvent } from 'react'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useSelection } from '../../../hooks/useSelection.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { Checkbox } from './components/atoms/Checkbox/Checkbox.tsx'",
  "import { useSelection } from './hooks/useSelection.ts'",
]

const TRANSACTIONS = [
  { id: 't1', name: 'Rent' },
  { id: 't2', name: 'Groceries' },
  { id: 't3', name: 'Salary' },
  { id: 't4', name: 'Electric bill' },
  { id: 't5', name: 'Transfer to savings' },
]
const ids = TRANSACTIONS.map((transaction) => transaction.id)

/** Shift + clique no texto de um rótulo seleciona texto no navegador, e a caixa não é marcada. Isso corta a seleção. */
const keepShiftClickFromSelectingText = (event: ReactMouseEvent<HTMLElement>) => {
  if (event.shiftKey) event.preventDefault()
}

function SelectionDemo() {
  const selection = useSelection(ids)
  return (
    <div style={stack}>
      <Checkbox checked={selection.allSelected} indeterminate={selection.someSelected} onChange={selection.toggleAll}>
        Select all
      </Checkbox>
      <div style={{ ...stack, paddingInlineStart: 'var(--space-md)' }} onMouseDown={keepShiftClickFromSelectingText}>
        {TRANSACTIONS.map((transaction) => (
          <Checkbox
            key={transaction.id}
            checked={selection.isSelected(transaction.id)}
            onChange={(event) => selection.toggle(transaction.id, (event.nativeEvent as MouseEvent).shiftKey)}
          >
            {transaction.name}
          </Checkbox>
        ))}
      </div>
      <p role="status" style={{ margin: 0 }} data-testid="selected">
        {selection.count} selected
      </p>
      <Button size="sm" variant="secondary" disabled={selection.count === 0} onClick={selection.clear}>
        Clear selection
      </Button>
    </div>
  )
}

export function UseSelectionPage() {
  return (
    <HookPage
      name="useSelection"
      source="src/hooks/useSelection.ts"
      importFrom="./hooks/useSelection.ts"
      related={[
        <>{hookLink('usePagination')}: pass only the ids of the current page, or all of them. Choose, and say which.</>,
        <>{hookLink('useConfirm')}: to confirm an action on the selected rows.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Give it the list of ids, in the order they appear. The checkbox at the top is mixed while only some rows are
            marked. Hold Shift while clicking to mark everything between the last row you touched and this one.
          </p>
          <p>
            Without the {c('onMouseDown')} on the wrapper, a Shift + click on the text of a label selects text in the browser,
            and the checkbox is not marked.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="Transactions"
            setup={`const selection = useSelection(['t1', 't2', 't3', 't4', 't5'])`}
            code={`<Checkbox
  checked={selection.allSelected}
  indeterminate={selection.someSelected}
  onChange={selection.toggleAll}
>
  Select all
</Checkbox>
<div onMouseDown={(event) => event.shiftKey && event.preventDefault()}>
<Checkbox
  checked={selection.isSelected('t1')}
  onChange={(event) => selection.toggle('t1', (event.nativeEvent as MouseEvent).shiftKey)}
>
  Rent
</Checkbox>
</div>
<p role="status">{selection.count} selected</p>
<Button disabled={selection.count === 0} onClick={selection.clear}>Clear selection</Button>`}
          >
            <SelectionDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Description']}
          rows={[[c('ids'), c('readonly (string | number)[]'), 'Every item of the list, in display order. An id that leaves the list leaves the selection.']]}
        />
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('selectedIds'), c('T[]'), 'The marked ids, in list order.'],
            [c('count'), c('number'), 'How many are marked.'],
            [c('allSelected'), c('boolean'), 'Every item is marked. False for an empty list.'],
            [c('someSelected'), c('boolean'), 'Some, but not all. Use it as the indeterminate state of the top checkbox.'],
            [c('isSelected'), c('(id: T) => boolean'), 'Whether one item is marked.'],
            [c('toggle'), c('(id: T, range?: boolean) => void'), 'Marks or unmarks one item. With range, applies the same to everything from the last item touched.'],
            [c('selectAll, clear'), c('() => void'), 'Mark everything, or nothing.'],
            [c('toggleAll'), c('() => void'), 'Marks everything, or clears if everything was marked.'],
          ]}
        />
        <p>The functions are new on every render, so keep them out of dependency lists.</p>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>Every row checkbox needs a label that says which row it is. Shift + click is a shortcut, never the only way to select a range.</li>
          <li>Announce the count in a {c('role="status"')} region, so a screen reader hears it change.</li>
          <li>The top checkbox is {c('aria-checked="mixed"')} while only some rows are marked. {c('Checkbox')} does that with {c('indeterminate')}.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
