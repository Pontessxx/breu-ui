import { useState } from 'react'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { ScenarioPage, Sample } from '../scenario.tsx'
import { c } from '../scenarios.tsx'
import { transactions } from '../transactions.ts'

function SearchDemo() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const found = transactions.filter((t) => t.name.toLowerCase().includes(q))

  return (
    <Sample column>
      <div role="search">
        <SearchField showLabel label="Search transactions" placeholder="Name of a transaction" value={query} onChange={setQuery} />
      </div>
      <p className="scenario-muted" role="status">
        {found.length === 0 ? `No transactions match “${query.trim()}”` : `${found.length} transactions`}
      </p>
      {found.length > 0 && (
        <ul className="scenario-list">
          {found.map((t) => (
            <li key={t.name}>
              <span>{t.name}</span>
              <span>{t.amount}</span>
            </li>
          ))}
        </ul>
      )}
    </Sample>
  )
}

export function SearchPage() {
  return (
    <ScenarioPage
      title="Search"
      description="Find things that match some criteria"
      intro={
        <p>
          Search goes from a scoped search, like finding a transaction in an account, to a global one that jumps anywhere
          in the product. Search and filter often share a field, but each follows its own pattern.
        </p>
      }
      where={[
        'Search transactions by name.',
        'Search a category when adding an expense.',
        'Search accounts by name.',
        'Search the documentation.',
      ]}
      related={['filter']}
      patterns={{
        'tables-and-lists': 'Show the results as rows.',
        'empty-states': 'Handle a search with no results.',
      }}
      guidelines={[
        <>Use the {c('SearchField')} for a simple search. It always has the search icon and a label for screen readers.</>,
        <>Use the {c('Autocomplete')} to pick from a known list.</>,
        <>Wrap the field in an element with {c('role="search"')}.</>,
        <>Show loading in the results, with {c('aria-busy')} on the list while it updates. See the Loading pattern.</>,
        <>Announce the number of results in a polite live region, and keep the query in the URL.</>,
      ]}
    >
      <DocsExample layout="row">
        <div style={{ width: '100%', maxWidth: '24rem' }}>
          <SearchDemo />
        </div>
      </DocsExample>

      <DocsSubsection id="search-vs-filter" title="Tell searching from filtering">
        <p>
          Call it “Search” when it finds things that may be out of view, and “Filter” when it narrows a visible list. Update
          the results as the person types when it is fast; otherwise, search on Enter.
        </p>
      </DocsSubsection>

      <DocsSubsection id="match-control" title="Match the search control to the task">
        <p>
          A {c('SearchField')} for one field, an {c('Autocomplete')} for a known list, and a dialog for a jump to anywhere in
          the product. Always use the search icon.
        </p>
      </DocsSubsection>

      <DocsSubsection id="always-respond" title="Always respond, even when nothing is found">
        <DoDont
          do="Name the query when nothing matches."
          dont="Leave the space empty."
          doSample={<span>No transactions match “rent 2023”.</span>}
          dontSample={<span className="scenario-muted"> </span>}
        />
        <p>Show loading, tie validation to the field, and show errors without blocking, with a way to try again.</p>
      </DocsSubsection>

      <DocsSubsection id="discoverable" title="Make search easy to find">
        <p>
          Show the field when the page loads. Use a specific label, like “Search transactions”. Add a keyboard shortcut only
          when search is frequent, make sure it does not clash with others, and show it on screen, not only in the
          placeholder.
        </p>
      </DocsSubsection>
    </ScenarioPage>
  )
}
