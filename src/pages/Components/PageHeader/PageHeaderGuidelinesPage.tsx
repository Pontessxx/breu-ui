import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function PageHeaderGuidelinesPage() {
  return (
    <ComponentPage
      name="PageHeader"
      slug="pageheader"
      description="PageHeader is the top of a page: where people are and what they can do there"
      status="Experimental"
      source="src/components/organisms/PageHeader"
      storybookId="organisms-pageheader"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Parent link</b> (optional): one level up.</li>
          <li><b>Context</b> (optional): a period or a short note.</li>
          <li><b>Title</b>: the name of the page.</li>
          <li><b>Description</b> (optional): one or two sentences.</li>
          <li><b>Actions</b> (optional): at most one primary.</li>
          <li><b>Navigation</b> (optional): views of the same page.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <ul>
          <li>Keep the title short and the same as in the navigation.</li>
          <li>Put actions on the whole page here; actions on one item stay with the item.</li>
          <li>Do not use the border together with the navigation.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
