import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'
import { Wireframe, WireframeRow } from '../../../components/molecules/Wireframe/Wireframe.tsx'
import { ScenarioPage } from '../scenario.tsx'
import { c } from '../scenarios.tsx'

export function ViewPage() {
  return (
    <ScenarioPage
      title="View"
      description="Show or examine content in a format or perspective"
      intro={
        <p>
          Viewing goes from reading a report to scanning a list and opening one item beside it. The main decision is the
          surface: where to show the content, and how much to interrupt.
        </p>
      }
      where={[
        'View the details of a transaction.',
        'View a budget by month or by category.',
        'View the balance chart by 6 or 12 months.',
        'View an account and its transactions.',
      ]}
      patterns={{
        'dates-numbers-currency': 'Format the dates and amounts of what is shown.',
        'tables-and-lists': 'Show many items as a table or a list.',
      }}
      guidelines={[
        <>Use a {c('NavList')} for side lists, {c('UnderlineTabs')} for views of the same data that change the URL, and a {c('SegmentedControl')} for views that do not.</>,
        <>Open substantial detail in a side panel, and use a centered dialog only for short, read-only content.</>,
        <>Use progressive disclosure for content that opens and closes.</>,
        <>Show a {c('Spinner')} or a {c('Skeleton')} in the content area only. Show errors in place, with a {c('Banner')}.</>,
        <>In a list with detail beside it, keep focus in the list.</>,
      ]}
    >
      <DocsSubsection id="match-content" title="Match the presentation to the content">
        <p>
          Show the essentials first. Primary content goes inline, substantial detail in a side panel, and short content in a
          dialog. Content shown on hover needs a way to reach it by touch. On a narrow screen, a side panel becomes a full
          screen.
        </p>
      </DocsSubsection>

      <DocsSubsection id="avoid-navigation" title="Avoid unnecessary navigation">
        <p>
          Open the detail beside the list, and let people move to the next item in place. If something is slow or fails,
          keep it in place with a retry.
        </p>
        <DoDont
          do="Open the detail beside the list."
          dont="Send the person to another page and back for each item."
          doSample={
            <WireframeRow>
              <Wireframe
                title="List and detail"
                size="narrow"
                regions={[{ kind: 'nav', label: 'List' }, { kind: 'content', label: 'Detail' }]}
              />
            </WireframeRow>
          }
          dontSample={
            <WireframeRow>
              <Wireframe title="Page per item" size="narrow" regions={[{ kind: 'content', label: 'Detail' }]} />
            </WireframeRow>
          }
        />
      </DocsSubsection>

      <DocsSubsection id="current-position" title="Make the current position unmistakable">
        <p>
          The active view, the selected item and what is open need a cue that is not only color, and must be exposed to
          assistive technology. The UnderlineTabs uses a line and {c('aria-current')}.
        </p>
        <DocsExample layout="row">
          <UnderlineTabs aria-label="Budget views">
            <UnderlineTabs.Item href="#month" aria-current="page">By month</UnderlineTabs.Item>
            <UnderlineTabs.Item href="#category" counter={8}>By category</UnderlineTabs.Item>
          </UnderlineTabs>
        </DocsExample>
      </DocsSubsection>

      <DocsSubsection id="share-restore" title="Let people share and restore what they see">
        <p>
          Keep meaningful state, like the tab, the selected item or the period, in the URL. Offer a way to copy the link.
        </p>
      </DocsSubsection>
    </ScenarioPage>
  )
}
