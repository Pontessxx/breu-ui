import { BellOff, Inbox, Lock, Plus, Receipt, RefreshCw, SearchX, TriangleAlert, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Table } from '../../../components/organisms/Table/Table.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const categories = ['Rent', 'Groceries', 'Transport', 'Leisure']

/** Uma busca que não acha nada: o resultado vai numa região que anuncia a mudança. */
function SearchDemo() {
  const [query, setQuery] = useState('Streaming')
  const matches = categories.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div style={{ width: '100%', maxWidth: '26rem', display: 'grid', gap: '0.75rem' }}>
      <SearchField label="Search categories" placeholder="Search categories" value={query} onChange={setQuery} showLabel />
      <div role="status">
        {matches.length > 0 ? (
          <ul style={{ margin: 0, paddingInlineStart: '1.25rem' }}>
            {matches.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ) : (
          <Blankslate size="sm" border>
            <Blankslate.Visual>
              <SearchX />
            </Blankslate.Visual>
            <Blankslate.Heading as="h3">No categories match “{query.trim()}”</Blankslate.Heading>
            <Blankslate.Description>Check the spelling, or search for something shorter.</Blankslate.Description>
            <Blankslate.PrimaryAction onClick={() => setQuery('')}>Clear search</Blankslate.PrimaryAction>
          </Blankslate>
        )}
      </div>
    </div>
  )
}

export function EmptyStatesPage() {
  return (
    <DocsPage title="Empty states" description="How to explain that there is nothing to show, and what to do about it">
      <p>
        A space with nothing in it is a moment to guide, not a failure. An empty state says why the space is empty and what
        the person can do next. Without it, a blank area looks like something broke.
      </p>

      <DocsSection id="kinds" title="Kinds of empty state">
        <p>
          The reason it is empty decides the message and the action. Pick the kind first, then write the text.
        </p>
        <DocsTable
          columns={['Kind', 'Why it is empty', 'What to offer']}
          rows={[
            [c('First use'), 'Nothing was created yet.', 'The action that creates the first item.'],
            [c('Cleared'), 'Everything was done or removed.', 'A short confirmation. An action only if one is likely.'],
            [c('No results'), 'A search or a filter matched nothing.', 'A way to widen it: clear the search or the filters.'],
            [c('Error'), 'The content could not be loaded.', 'A retry, and what happened if it is known.'],
            [c('No permission'), 'The person is not allowed to see it.', 'Who can give access, or how to ask.'],
          ]}
        />
        <DocsSubsection id="first-use" title="First use">
          <DocsExample>
            <Blankslate border narrow>
              <Blankslate.Visual>
                <Wallet />
              </Blankslate.Visual>
              <Blankslate.Heading as="h4">No accounts yet</Blankslate.Heading>
              <Blankslate.Description>Add an account to start tracking your balance.</Blankslate.Description>
              <Blankslate.PrimaryAction leadingVisual={Plus}>Add account</Blankslate.PrimaryAction>
            </Blankslate>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="cleared" title="Cleared">
          <DocsExample>
            <Blankslate border narrow>
              <Blankslate.Visual>
                <Inbox />
              </Blankslate.Visual>
              <Blankslate.Heading as="h4">You are all caught up</Blankslate.Heading>
              <Blankslate.Description>New notifications will show up here.</Blankslate.Description>
            </Blankslate>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="no-permission" title="No permission">
          <DocsExample>
            <Blankslate border narrow>
              <Blankslate.Visual>
                <Lock />
              </Blankslate.Visual>
              <Blankslate.Heading as="h4">You do not have access to this report</Blankslate.Heading>
              <Blankslate.Description>Ask an owner of the workspace to share it with you.</Blankslate.Description>
              <Blankslate.PrimaryAction>Request access</Blankslate.PrimaryAction>
            </Blankslate>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="writing" title="Writing the message">
        <ul>
          <li>Say why it is empty first, then what to do. “No transactions yet” before “Add the first one”.</li>
          <li>The heading is a short phrase about the state, not a sentence of instructions.</li>
          <li>The description has one or two sentences. Do not repeat the heading.</li>
          <li>One primary action. A secondary link only for another path, like “Learn more”.</li>
          <li>Name the thing: “No budgets yet”, not “Nothing here”.</li>
        </ul>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="Says why, and offers the next step.">
            <Blankslate size="sm" border>
              <Blankslate.Visual>
                <Receipt />
              </Blankslate.Visual>
              <Blankslate.Heading as="h3">No transactions yet</Blankslate.Heading>
              <Blankslate.Description>Add the first one to start tracking.</Blankslate.Description>
              <Blankslate.PrimaryAction leadingVisual={Plus}>New entry</Blankslate.PrimaryAction>
            </Blankslate>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="Vague. It does not say what is missing or what to do.">
            <Blankslate size="sm" border>
              <Blankslate.Visual>
                <TriangleAlert />
              </Blankslate.Visual>
              <Blankslate.Heading as="h3">Oops, nothing here!</Blankslate.Heading>
              <Blankslate.Description>Looks like there is nothing to show at the moment.</Blankslate.Description>
            </Blankslate>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="placement" title="Where it appears">
        <p>
          The size follows the space. Use {c('size="lg"')} with {c('spacious')} for a whole page, {c('md')} in a card or a
          panel, and {c('sm')} inside a table or a list.
        </p>
        <DocsSubsection id="in-a-card" title="Inside a card">
          <DocsExample narrow>
            <Card>
              <Card.Body>
                <Blankslate size="sm">
                  <Blankslate.Visual>
                    <BellOff />
                  </Blankslate.Visual>
                  <Blankslate.Heading as="h4">No alerts set</Blankslate.Heading>
                  <Blankslate.Description>Get notified when a bill is about to be due.</Blankslate.Description>
                  <Blankslate.PrimaryAction>Create alert</Blankslate.PrimaryAction>
                </Blankslate>
              </Card.Body>
            </Card>
          </DocsExample>
        </DocsSubsection>
        <DocsSubsection id="in-a-table" title="Inside a table">
          <p>
            The column headers stay, so people know what will show there. See{' '}
            <Link inline to="/patterns/tables-and-lists">Tables and lists</Link> for the other table states.
          </p>
          <DocsExample>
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
                      <Blankslate.Heading as="h4">No transactions yet</Blankslate.Heading>
                      <Blankslate.Description>Add the first one to start tracking.</Blankslate.Description>
                      <Blankslate.PrimaryAction leadingVisual={Plus}>New entry</Blankslate.PrimaryAction>
                    </Blankslate>
                  </Table.Empty>
                </Table.Body>
              </Table>
            </Table.Container>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="no-results" title="No results">
        <p>
          When a search or a filter matches nothing, echo what was searched and offer a way back. The area that holds the
          results is a live region, so the change is announced.
        </p>
        <DocsExample>
          <SearchDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="errors" title="Errors and permissions">
        <ul>
          <li>
            If the content failed to load, use the error kind with a retry. If only part of the page failed, a{' '}
            <Link inline to="/components/banner">Banner</Link> above the content is lighter. See{' '}
            <Link inline to="/patterns/notification-messaging">Notification messaging</Link>.
          </li>
          <li>Do not blame the person. Say what happened and what they can do.</li>
          <li>For no permission, name who can help. Do not just say “Access denied”.</li>
        </ul>
        <DocsExample>
          <Blankslate border narrow size="sm">
            <Blankslate.Visual>
              <TriangleAlert />
            </Blankslate.Visual>
            <Blankslate.Heading as="h3">We could not load your budgets</Blankslate.Heading>
            <Blankslate.Description>Check your connection and try again.</Blankslate.Description>
            <Blankslate.PrimaryAction leadingVisual={RefreshCw}>Try again</Blankslate.PrimaryAction>
          </Blankslate>
        </DocsExample>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>
            Use the heading level that fits the page. {c('Blankslate.Heading')} takes {c('as')}: an {c('h2')} for a whole
            page, an {c('h3')} inside a section, and so on down the outline.
          </li>
          <li>The icon is decorative and hidden from assistive technology. The text carries the meaning.</li>
          <li>Do not move focus to an empty state that appears by itself. Announce a change with a live region.</li>
          <li>The primary action is a real button or link, reachable with the keyboard like any other.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link inline to="/components/blankslate">Blankslate</Link>, for the state itself.</li>
          <li><Link inline to="/components/table">Table</Link>, which holds an empty state in its body.</li>
          <li><Link inline to="/components/card">Card</Link>, when the empty area is a panel.</li>
          <li><Link inline to="/components/banner">Banner</Link>, when only part of the page failed.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
