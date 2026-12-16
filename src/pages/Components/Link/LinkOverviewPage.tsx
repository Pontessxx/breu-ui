import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Link } from './components/atoms/Link/Link.tsx'"

export function LinkOverviewPage() {
  return (
    <ComponentPage
      name="Link"
      slug="link"
      description="Links are used to apply styles to hyperlink text"
      status="Experimental"
      source="src/components/atoms/Link"
      storybookId="atoms-link"
    >
      <p>
        Link styles hyperlink text. It takes people to another page, another site or a file. For an action on the same
        page, like saving or opening a dialog, use a Button.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Use {c('href')} for a plain link. It renders a standard {c('<a>')}, and the children are the visible text.
          </p>
          <CodeExample imports={[IMPORT]} name="DefaultLink" code={`<Link href="#">Link</Link>`}>
            <Link href="#">Link</Link>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="router" title="With the router of the app">
          <p>
            Use {c('to')} for a route of the app, so the page changes without a full reload. {c('to')} and {c('href')} are
            the same pair that the other navigation components take.
          </p>
          <CodeExample imports={[IMPORT]} name="RouterLink" code={`<Link to="/components/button">Button</Link>`}>
            <Link to="/components/button">Button</Link>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="inline" title="Inline with text">
          <p>
            {c('inline')} is for a link in the middle of a sentence. It stays underlined, so the link does not depend on
            color alone to be seen.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="InlineLink"
            code={`<p>
  Do not click on this <Link href="#" inline>link</Link> because it goes nowhere.
</p>`}
          >
            <p style={{ margin: 0 }}>
              Do not click on this <Link href="#" inline>link</Link> because it goes nowhere.
            </p>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="muted" title="Muted">
          <p>
            {c('muted')} uses a quieter color, and the color of a link only on hover. It changes the look and nothing else,
            so it cannot be the only way to tell a link from text.
          </p>
          <CodeExample imports={[IMPORT]} name="MutedLink" code={`<Link href="#" muted>Link</Link>`}>
            <Link href="#" muted>Link</Link>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="external" title="Opening in a new tab">
          <p>
            {c('external')} opens the link in a new tab. It adds an icon, and a hidden text “(opens in a new tab)” so a screen
            reader says it too. It also sets {c('rel="noopener noreferrer"')}.
          </p>
          <CodeExample imports={[IMPORT]} name="ExternalLinkExample" code={`<Link href="https://example.com" external>Open the docs</Link>`}>
            <Link href="https://example.com" external>Open the docs</Link>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="link-props" title="Link">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The visible text. It must say where the link goes.'],
              [c('href'), c('string'), '–', 'The URL of a plain link.'],
              [c('to'), c('string'), '–', 'The path, for the router of the app.'],
              [c('inline'), c('boolean'), c('false'), 'For a link inside a text. It stays underlined.'],
              [c('muted'), c('boolean'), c('false'), 'A quieter color. It only changes the look.'],
              [c('external'), c('boolean'), c('false'), 'Opens in a new tab, with an icon and a hint for screen readers.'],
              [c('ref'), c('Ref<HTMLAnchorElement>'), '–', 'A ref to the anchor.'],
            ]}
          />
          <p>The other attributes of an {c('<a>')}, like {c('download')} or {c('aria-label')}, go to the anchor.</p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component also takes {c('as')}, to render another element, and {c('hoverColor')}, which Primer itself
          marks as deprecated. Breu has neither. For the router, use {c('to')}. {c('external')} is not in Primer: Breu added it,
          because the new-tab warning was being written by hand in each place.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
