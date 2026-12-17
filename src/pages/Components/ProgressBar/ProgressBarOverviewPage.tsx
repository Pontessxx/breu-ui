import { Code } from '../../../components/atoms/Code/Code.tsx'
import { ProgressBar } from '../../../components/atoms/ProgressBar/ProgressBar.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { ProgressBar } from './components/atoms/ProgressBar/ProgressBar.tsx'"
const wide = { display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '24rem' } as const
const muted = { color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' } as const

const PARTS = [
  { label: 'Offers', progress: 30, bg: 'success' },
  { label: 'Interviews', progress: 15, bg: 'accent' },
  { label: 'Closed', progress: 5, bg: 'danger' },
] as const

export function ProgressBarOverviewPage() {
  return (
    <ComponentPage
      name="ProgressBar"
      slug="progressbar"
      description="A simple chart to show how complete something is, or the parts of a whole"
      status="Experimental"
      source="src/components/atoms/ProgressBar"
      storybookId="atoms-progressbar"
    >
      <p>
        ProgressBar shows how complete something is, or how a whole is split. It does not take focus. For a wait of unknown
        length, use a {c('Spinner')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            {c('progress')} goes from 0 to 100. Give the bar a name that says what it measures and how far it is.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultProgressBar"
            code={`<ProgressBar progress={33} aria-label="4 of 12 tasks completed" />`}
          >
            <div style={wide}>
              <ProgressBar progress={33} aria-label="4 of 12 tasks completed" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="text" title="With a visible value">
          <p>
            Show the value as text beside the bar. Leave it out only when the progress is meant to be vague. Name the bar
            from that text with {c('aria-labelledby')}, so it is not said twice.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="ProgressBarWithText"
            code={`<ProgressBar progress={33} aria-labelledby="tasks" />
<span id="tasks">4 of 12 tasks completed</span>`}
          >
            <div style={wide}>
              <ProgressBar progress={33} aria-labelledby="tasks-done" />
              <span id="tasks-done" style={muted}>4 of 12 tasks completed</span>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="segments" title="Multiple segments">
          <p>
            Put a {c('ProgressBar.Item')} for each part, set {c('aria-valuenow')} on the bar and add a legend. Keep the parts
            few.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="SegmentedProgressBar"
            code={`<ProgressBar aria-valuenow={50} aria-label="Applications: 30% offers, 15% interviews, 5% closed">
  <ProgressBar.Item progress={30} bg="success" />
  <ProgressBar.Item progress={15} bg="accent" />
  <ProgressBar.Item progress={5} bg="danger" />
</ProgressBar>`}
          >
            <div style={wide}>
              <ProgressBar aria-valuenow={50} aria-label="Applications: 30% offers, 15% interviews, 5% closed">
                {PARTS.map((part) => (
                  <ProgressBar.Item key={part.label} progress={part.progress} bg={part.bg} />
                ))}
              </ProgressBar>
              <ul style={{ ...muted, display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: 0, padding: 0, listStyle: 'none' }}>
                {PARTS.map((part) => (
                  <li key={part.label} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <span aria-hidden="true" style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: `var(--color-${part.bg})` }} />
                    {part.label} {part.progress}%
                  </li>
                ))}
              </ul>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="animated" title="Animated">
          <p>The filled part pulses. It stops for people who ask for less motion.</p>
          <CodeExample
            imports={[IMPORT]}
            name="AnimatedProgressBar"
            code={`<ProgressBar animated progress={33} aria-label="Uploading, 33%" />`}
          >
            <div style={wide}>
              <ProgressBar animated progress={33} aria-label="Uploading, 33%" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="color" title="Custom color">
          <p>
            {c('bg')} colors the filled part. To color the track, the part still to go, set {c('backgroundColor')} with{' '}
            {c('style')}. Use the semantic tokens, so that both themes work.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="CustomColorProgressBar"
            code={`<ProgressBar bg="success" progress={33} aria-label="4 of 12 tasks completed" />
<ProgressBar
  bg="success"
  style={{ backgroundColor: 'var(--color-info)' }}
  progress={33}
  aria-label="4 of 12 tasks completed"
/>`}
          >
            <div style={wide}>
              <ProgressBar bg="success" progress={33} aria-label="4 of 12 tasks completed" />
              <ProgressBar bg="success" style={{ backgroundColor: 'var(--color-info)' }} progress={33} aria-label="4 of 12 tasks completed" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size and inline">
          <p>
            {c('barSize')} is {c('sm')}, {c('md')} or {c('lg')}. {c('inline')} makes a short bar that sits in a line
            of text.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="ProgressBarSizes"
            code={`<ProgressBar barSize="sm" progress={33} aria-label="Small" />
<ProgressBar progress={50} aria-label="Default" />
<ProgressBar barSize="lg" progress={66} aria-label="Large" />
<ProgressBar inline progress={75} aria-label="9 of 12" />`}
          >
            <div style={wide}>
              <ProgressBar barSize="sm" progress={33} aria-label="Small" />
              <ProgressBar progress={50} aria-label="Default" />
              <ProgressBar barSize="lg" progress={66} aria-label="Large" />
              <span style={muted}>
                <ProgressBar inline progress={75} aria-label="9 of 12" /> 9 of 12
              </span>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="bar-props" title="ProgressBar">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('progress'), c('number'), c('0'), 'From 0 to 100.'],
              [c('bg'), c("'accent' | 'success' | 'warning' | 'danger' | 'info'"), c('accent'), 'The color, from the semantic tokens.'],
              [c('barSize'), c("'sm' | 'md' | 'lg'"), c('md'), '0.25rem, 0.5rem, 0.75rem.'],
              [c('animated'), c('boolean'), c('false'), 'The filled part pulses.'],
              [c('inline'), c('boolean'), c('false'), 'A short bar in a line of text.'],
              [c('aria-label'), c('string'), '–', 'The name. Required, unless you use aria-labelledby.'],
              ['…', 'Attributes of a span', '–', 'Passed to the bar.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item-props" title="ProgressBar.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('progress'), c('number'), c('0'), 'The size of the part, from 0 to 100.'],
              [c('bg'), c("'accent' | 'success' | 'warning' | 'danger' | 'info'"), c('accent'), 'The color.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>
          The default color is {c('accent')}, not success. {c('bg')} takes a name of a Breu color, not a token path. The items
          are only visual: Primer labels each one, but the content of a progress bar is not read, so the name goes on the bar.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
