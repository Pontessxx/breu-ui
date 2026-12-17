import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Spinner } from '../../../components/atoms/Spinner/Spinner.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Spinner } from './components/atoms/Spinner/Spinner.tsx'"
const row = { display: 'flex', gap: '1.5rem', alignItems: 'center' } as const

export function SpinnerOverviewPage() {
  return (
    <ComponentPage
      name="Spinner"
      slug="spinner"
      description="Spinner is an indeterminate loading indicator"
      status="Experimental"
      source="src/components/atoms/Spinner"
      storybookId="atoms-spinner"
    >
      <p>
        A spinner shows that something is happening when there is no way to know how long it takes. It can stand alone or go
        with a message. When progress is known, use a {c('ProgressBar')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>Medium, with the hidden text “Loading”.</p>
          <CodeExample imports={[IMPORT]} name="DefaultSpinner" code={`<Spinner />`}>
            <Spinner />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Custom size">
          <p>{c('sm')} is 1rem, {c('md')} 2rem and {c('lg')} 4rem.</p>
          <CodeExample imports={[IMPORT]} name="SpinnerSizes" code={`<Spinner size="lg" />
<Spinner size="md" />
<Spinner size="sm" />`}>
            <div style={row}>
              <Spinner size="lg" />
              <Spinner size="md" />
              <Spinner size="sm" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="text" title="Screen reader text">
          <p>
            {c('srText')} says what is loading. When a visible text already says it, pass {c('null')}, so it is not said
            twice.
          </p>
          <CodeExample imports={[IMPORT]} name="SpinnerWithText" code={`<Spinner srText="Loading status checks" />

<Spinner size="sm" srText={null} />
<span>Loading details</span>`}>
            <div style={row}>
              <Spinner srText="Loading status checks" />
              <span style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
                <Spinner size="sm" srText={null} />
                Loading details
              </span>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="delay" title="Delay">
          <p>
            {c('delay')} waits before showing, so that a fast load does not flash: {c('short')} is 300ms, {c('long')} or{' '}
            {c('true')} 1000ms, or a number of milliseconds.
          </p>
          <CodeExample imports={[IMPORT]} name="DelayedSpinner" code={`<Spinner delay="long" />`}>
            <Spinner delay="long" />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), c("'sm' | 'md' | 'lg'"), c('md'), 'Width and height.'],
            [c('srText'), c('string | null'), c('Loading'), 'Text for screen readers.'],
            [c('delay'), c("boolean | 'short' | 'long' | number"), c('false'), 'Time before it appears.'],
            ['…', 'Attributes of an svg', '–', 'className, style and data attributes go to the drawing.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>
          The deprecated {c('aria-label')} was not built: use {c('srText')}. The ring has no faint track behind it.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
