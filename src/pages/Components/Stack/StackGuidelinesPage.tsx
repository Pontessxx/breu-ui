import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function StackGuidelinesPage() {
  return (
    <ComponentPage
      name="Stack"
      slug="stack"
      description="Stack lays out its children in a column or a row, with the same space between them"
      status="Experimental"
      source="src/components/atoms/Stack"
      storybookId="atoms-stack"
    >
      <DocsSection id="use" title="Usage">
        <ul>
          <li>Pick the gap by how related the items are: closer means related.</li>
          <li>Nest stacks for rows inside a column.</li>
          <li>For records with columns, use a Table.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
