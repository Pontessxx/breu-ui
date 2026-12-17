import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function BannerGuidelinesPage() {
  return (
    <ComponentPage
      name="Banner"
      slug="banner"
      description="Banner is used to highlight important information"
      status="Experimental"
      source="src/components/molecules/Banner"
      storybookId="molecules-banner"
    >
      <p>Use a banner to highlight important information, or to give feedback after something the person did.</p>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Use it sparingly.</b> A banner interrupts.</li>
          <li><b>Keep the message short and direct.</b> One text size, plus the title when it helps to scan.</li>
          <li><b>One banner per page at a time.</b> Stacked banners are confusing and stop being read.</li>
        </ul>
        <DoDont
          do="Say what happened and what to do, in one banner."
          dont="Do not use a banner for what the screen already shows."
          doSample={
            <Banner variant="critical" layout="compact">
              <Banner.Title as="h4">The job could not be saved</Banner.Title>
              <Banner.Description>Check your connection and try again.</Banner.Description>
            </Banner>
          }
          dontSample={
            <Banner variant="success" layout="compact">
              <Banner.Title as="h4">The page loaded</Banner.Title>
              <Banner.Description>You can see your jobs.</Banner.Description>
            </Banner>
          }
        />
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsTable
          columns={['Variant', 'Use it for', 'Example']}
          rows={[
            [c('critical'), 'Errors to solve, and destructive actions.', 'A form with errors, before deleting a repository.'],
            [c('warning'), 'Potential problems.', 'No connection, items hidden by a filter.'],
            [c('success'), 'Something worked, and the screen does not show it.', 'A job moved to another board.'],
            [c('info'), 'Context that is not critical.', 'A new feature, something in progress.'],
            [c('upsell'), 'A feature that a paid plan turns on.', 'Extra boards.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="title-and-actions" title="Title and actions">
        <DocsSubsection id="title" title="Title">
          <p>
            Every banner has a title, because it is a heading of the page. Show it when the message is complex or long. Hide
            it with {c('hideTitle')} when the text is short and clear.
          </p>
        </DocsSubsection>
        <DocsSubsection id="actions" title="Actions">
          <p>
            At most two, and one is better. With two, the primary is the recommended one, and the secondary explains more.
            With one, choose primary or secondary by how much attention it should get.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="dismiss" title="Dismissing">
        <ul>
          <li>Offer a close button for information, and for what the person cannot solve. Remember the choice when it makes sense.</li>
          <li>Do not offer it when closing by mistake would hide something the person needs.</li>
          <li>A critical banner can be closed when it reports a failed action. When it warns about a destructive action, it cannot.</li>
        </ul>
      </DocsSection>

      <DocsSection id="position" title="Position and size">
        <ul>
          <li>Put it near the section it is about. For the whole page, above the page title.</li>
          <li>In a dialog, below the header.</li>
          <li>
            Use {c('flush')} only in tight places: a small dialog, a table, a card. At the top of a page it looks like a
            system announcement.
          </li>
          <li>In narrow spaces the actions go below the text on their own.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
