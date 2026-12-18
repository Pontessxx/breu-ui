import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'
import { transactions } from '../transactions.ts'

const kinds = ['All', 'Income', 'Expenses']

function FilterDemo() {
  const [kind, setKind] = useState('All')
  const shown = kind === 'All' ? transactions : transactions.filter((t) => t.kind === kind)

  return (
    <Sample column>
      <SegmentedControl aria-label="Filter transactions" onChange={(index) => setKind(kinds[index])}>
        {kinds.map((name) => (
          <SegmentedControl.Button key={name} selected={kind === name}>
            {name}
          </SegmentedControl.Button>
        ))}
      </SegmentedControl>
      <p className="scenario-muted" role="status">
        {shown.length} transactions{kind === 'All' ? '' : ` · ${kind.toLowerCase()}`}
      </p>
      <ul className="scenario-list">
        {shown.map((t) => (
          <li key={t.name}>
            <span>{t.name}</span>
            <span>{t.amount}</span>
          </li>
        ))}
      </ul>
    </Sample>
  )
}

export function FilterPage() {
  return (
    <ScenarioPage
      title="Filter"
      description="Narrow a collection down to the items that match some criteria"
      intro={
        <p>
          Filtering narrows what is already on the screen. Finding something that is not in view yet is a search.
        </p>
      }
      where={[
        'Filter transactions by income or expenses.',
        'Filter by category, account or period.',
        'Filter transactions by status.',
        'Filter a dashboard by month.',
      ]}
      related={['search']}
      patterns={{
        'tables-and-lists': 'Filter the rows of a table or a list.',
        'empty-states': 'Say what to change when no item matches.',
        'dates-numbers-currency': 'Format periods and amounts in the filters.',
      }}
      guidelines={[
        <>Use a {c('SegmentedControl')} for two to four options, an {c('ActionMenu')} for a short list, and an {c('Autocomplete')} for a long list that needs typing.</>,
        <>Every filter has a visible label. A placeholder is not a label. Show the chosen value in the trigger.</>,
        <>Put filters on top of the content they filter, and keep the state in the URL.</>,
        <>Show loading in the results area, not over the whole page. See the Loading pattern.</>,
        <>Announce the number of results with {c('role="status"')}. Show errors with a {c('Banner')} or an {c('InlineMessage')}, never only a toast.</>,
      ]}
    >
      <DocsExample layout="row">
        <div style={{ width: '100%', maxWidth: '24rem' }}>
          <FilterDemo />
        </div>
      </DocsExample>

      <DocsSubsection id="match-control" title="Match the control to the filtering task">
        <p>
          When the options are known and the list is small, apply the filter at once. Do not fetch from the server on every
          key press.
        </p>
      </DocsSubsection>

      <DocsSubsection id="visible-state" title="Make the filter state visible and recoverable">
        <ul>
          <li>Keep the filters in the URL, so the view can be shared and restored.</li>
          <li>Offer a way to clear all the filters.</li>
          <li>Show that a filter is active with more than color, like the selected value in the label.</li>
          <li>When nothing matches, the empty state names the active filters.</li>
        </ul>
        <DoDont
          do="Name the filter in the empty state and offer to clear it."
          dont="Show an empty list with no explanation."
          doSample={
            <Sample column>
              <span>No expenses in March.</span>
              <div className="scenario-actions">
                <Button size="sm">Clear filters</Button>
              </div>
            </Sample>
          }
          dontSample={<span className="scenario-muted">No results.</span>}
        />
      </DocsSubsection>

      <DocsSubsection id="communicate" title="Communicate changes without disrupting the task">
        <p>
          Announce the number of results with {c('role="status"')}. Validate inline. If a filter fails, say so: never go
          back to the old results in silence.
        </p>
      </DocsSubsection>
    </ScenarioPage>
  )
}
