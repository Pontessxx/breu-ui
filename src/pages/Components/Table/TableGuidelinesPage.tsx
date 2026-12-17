import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TableGuidelinesPage() {
  return (
    <ComponentPage
      name="Table"
      slug="table"
      description="Table shows records in rows and columns, to compare, sort and act on them"
      status="Experimental"
      source="src/components/organisms/Table"
      storybookId="organisms-table"
    >
      <p>A table is for comparing. For a list with no columns to compare, use a list.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Toolbar</b> (optional): search on one side, actions on the other.</li>
          <li><b>Column header</b>: one or two words.</li>
          <li><b>Rows</b>: one record each, with the cell that names it.</li>
          <li><b>Footer</b> (optional): pagination.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li>Align numbers to the end, with {c('align="end"')}.</li>
          <li>Show “—” when there is no value.</li>
          <li>Use one date format in a column.</li>
          <li>Give a status an icon and a word, with {c('Label')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="actions" title="Actions">
        <ul>
          <li><b>One row:</b> a menu at the end of the row.</li>
          <li><b>Several rows:</b> select them, and use the batch bar.</li>
          <li><b>The whole table:</b> buttons in the toolbar.</li>
        </ul>
      </DocsSection>

      <DocsSection id="small-screens" title="Small screens">
        <ul>
          <li>The first cell is the title of the card: put there what names the row.</li>
          <li>Column titles are read from the header, so keep them short.</li>
          <li>The sort buttons are in the header, which the cards hide. Offer another way to sort, like a menu in the toolbar.</li>
        </ul>
      </DocsSection>

      <DocsSection id="states" title="States">
        <ul>
          <li><b>Loading:</b> skeleton rows, not a spinner.</li>
          <li><b>Empty:</b> a Blankslate that says why and what to do.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
