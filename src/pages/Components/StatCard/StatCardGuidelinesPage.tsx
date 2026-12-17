import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function StatCardGuidelinesPage() {
  return (
    <ComponentPage
      name="StatCard"
      slug="statcard"
      description="StatCard shows one number with its context"
      status="Experimental"
      source="src/components/molecules/StatCard"
      storybookId="molecules-statcard"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Label</b>: what the number is, with an optional icon.</li>
          <li><b>Value</b>: one number.</li>
          <li><b>Delta</b> (optional): the change, or a short note.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <ul>
          <li>Show a few: four in a row is a good limit.</li>
          <li>Compare with a clear period, like “vs. November”.</li>
          <li>Color by meaning, not by direction: a falling expense is good.</li>
          <li>For many numbers to compare, use a Table.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
