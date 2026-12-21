import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CounterLabel } from '../../../components/atoms/CounterLabel/CounterLabel.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'center' } as const

export function CounterLabelOverviewPage() {
  return (
    <ComponentPage
      name="CounterLabel"
      slug="counterlabel"
      description="CounterLabel adds a count to a navigation item or a button"
      status="Experimental"
      source="src/components/atoms/CounterLabel"
      storybookId="atoms-counterlabel"
    >
      <p>Use it beside the text that says what is counted.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>The quiet one.</p>
          <CodeExample imports={["import { CounterLabel } from './components/atoms/CounterLabel/CounterLabel.tsx'"]} name="CounterLabelDefault" code={`<CounterLabel>12</CounterLabel>`}>
            <div style={row}>
              <CounterLabel>12</CounterLabel>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="primary" title="Primary">
          <p>For the selected item.</p>
          <CodeExample imports={["import { CounterLabel } from './components/atoms/CounterLabel/CounterLabel.tsx'"]} name="CounterLabelPrimary" code={`<CounterLabel variant="primary">24</CounterLabel>`}>
            <div style={row}>
              <CounterLabel variant="primary">24</CounterLabel>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="colors" title="Colors">
          <p>
            {c('color')} takes any Breu color, by its name without {c('--color-')}, for the background. The number uses the
            base color on a {c('-subtle')} background, like {c('info')} on {c('info-subtle')}, then the matching {c('on-')} color
            when there is one, like {c('on-danger')}, and the page background otherwise.{' '}
            {c('textColor')} picks the color of the number. Any color is allowed, so check the contrast: the number needs 4.5:1
            against the background, in both themes.
          </p>
          <CodeExample
            imports={["import { CounterLabel } from './components/atoms/CounterLabel/CounterLabel.tsx'"]}
            name="CounterLabelColors"
            code={`<span>Failed <CounterLabel color="danger">2</CounterLabel></span>
<span>Paid <CounterLabel color="success-subtle" textColor="success">18</CounterLabel></span>`}
          >
            <div style={row}>
              <span>Failed <CounterLabel color="danger">2</CounterLabel></span>
              <span>Paid <CounterLabel color="success-subtle" textColor="success">18</CounterLabel></span>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="context" title="In context">
          <CodeExample imports={["import { CounterLabel } from './components/atoms/CounterLabel/CounterLabel.tsx'"]} name="CounterLabelContext" code={`<span>Applied <CounterLabel>12</CounterLabel></span>
<span>Interviews <CounterLabel>5</CounterLabel></span>`}>
            <div style={row}>
              <span>Applied <CounterLabel>12</CounterLabel></span>
              <span>Interviews <CounterLabel>5</CounterLabel></span>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("variant"), c("'primary' | 'secondary'"), c("secondary"), "Emphasis."],
            [c('color'), c('ColorToken'), '–', 'Any Breu color, for the background. It wins over the variant.'],
            [c('textColor'), c('ColorToken'), '–', 'Any Breu color, for the number. By default, the base color of a -subtle background, the matching on- color, or the page background.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
