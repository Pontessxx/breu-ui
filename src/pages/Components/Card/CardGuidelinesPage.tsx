import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function CardGuidelinesPage() {
  return (
    <ComponentPage
      name="Card"
      slug="card"
      description="Card groups the content of one subject in a box"
      status="Experimental"
      source="src/components/molecules/Card"
      storybookId="molecules-card"
    >
      <DocsSection id="choose" title="Card or StatCard">
        <ul>
          <li><b>Card</b>: a subject to open or a block of content.</li>
          <li><b>StatCard</b>: one number to watch, with its change.</li>
        </ul>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Image</b> (optional).</li>
          <li><b>Header</b> (optional): the title and one action.</li>
          <li><b>Body</b>: heading, description or other content.</li>
          <li><b>Footer</b> (optional): a short note.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <ul>
          <li>A link card has one destination. Do not put other buttons inside it.</li>
          <li>Keep cards in a row the same in structure.</li>
          <li>Do not put a card inside a card.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
