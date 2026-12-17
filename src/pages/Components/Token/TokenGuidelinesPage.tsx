import { Token } from '../../../components/atoms/Token/Token.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem' } as const

export function TokenGuidelinesPage() {
  return (
    <ComponentPage
      name="Token"
      slug="token"
      description="Token is a compact representation of an object, typically used to show a collection of related metadata"
      status="Experimental"
      source="src/components/atoms/Token"
      storybookId="atoms-token"
    >
      <p>Tokens usually come in groups, as read-only labels or as values being entered.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Leading visual</b> (optional): an icon or a picture of the person.</li>
          <li><b>Label</b> (required): short text.</li>
          <li><b>Remove button</b> (optional): takes the token out of a group that can be edited.</li>
        </ul>
        <DoDont
          do="Keep the labels short and the size the same in a group."
          dont="Do not mix sizes or write sentences."
          doSample={
            <div style={row}>
              <Token text="Remote" />
              <Token text="Senior" />
              <Token text="React" />
            </div>
          }
          dontSample={
            <div style={row}>
              <Token size="xl" text="I would like it to be remote" />
              <Token size="sm" text="Senior" />
            </div>
          }
        />
      </DocsSection>

      <DocsSection id="interactivity" title="Interactivity">
        <p>
          A token can act like a link or a button, but it does not replace them: for the main action of a screen, use a
          Button. A label token may link to the list of items with that label.
        </p>
      </DocsSection>

      <DocsSection id="truncating" title="Little space">
        <p>
          In a tight place, like a table cell, show one line of tokens and say how many are hidden, like “+3”, with a name
          such as “3 more tokens”. People must still be able to reach all of them, for example in a detail view.
        </p>
      </DocsSection>

      <DocsSection id="data-entry" title="Data entry">
        <p>
          To enter values, use TextInputWithTokens, and Autocomplete to choose them from a list. It must be clear that the
          person is editing. A field can wrap tokens and grow; set a maximum height and let it scroll.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
