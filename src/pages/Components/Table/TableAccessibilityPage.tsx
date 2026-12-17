import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TableAccessibilityPage() {
  return (
    <ComponentPage
      name="Table"
      slug="table"
      description="Table shows records in rows and columns, to compare, sort and act on them"
      status="Experimental"
      source="src/components/organisms/Table"
      storybookId="organisms-table"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>A native table, with column and row headers.</li>
          <li>A sortable header is a button, and the column says its order with {c('aria-sort')}.</li>
          <li>When the table scrolls sideways, the area takes focus.</li>
          <li>The number of selected rows is announced.</li>
          <li>As cards, the table keeps its roles, so it is still read as a table.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name the table</b> with {c('aria-label')} or {c('aria-labelledby')}.</li>
          <li><b>Name each checkbox and menu</b> with the row, like “Select Rent”.</li>
          <li><b>Set {c('rowHeader')}</b> on the cell that names the row.</li>
          <li><b>Move focus</b> after deleting rows.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
