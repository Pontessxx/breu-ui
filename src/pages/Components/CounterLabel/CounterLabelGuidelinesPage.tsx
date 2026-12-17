import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { CounterLabel } from '../../../components/atoms/CounterLabel/CounterLabel.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export function CounterLabelGuidelinesPage() {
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

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Number</b> in a pill, in the mono font.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <DoDont
          do="Pair it with what is counted."
          dont="Do not show a number alone."
          doSample={
            <div style={row}>
              <span>Interviews <CounterLabel>5</CounterLabel></span>
            </div>
          }
          dontSample={
            <div style={row}>
              <CounterLabel>5</CounterLabel>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
