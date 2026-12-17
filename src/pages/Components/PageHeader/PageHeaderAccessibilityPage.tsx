import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PageHeaderAccessibilityPage() {
  return (
    <ComponentPage
      name="PageHeader"
      slug="pageheader"
      description="PageHeader is the top of a page: where people are and what they can do there"
      status="Experimental"
      source="src/components/organisms/PageHeader"
      storybookId="organisms-pageheader"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>It is a header element with a real heading.</li>
          <li>The parent link is a link with visible text; the arrow is decorative.</li>
          <li>Status after the title stays outside the heading.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Have one {c('h1')} per page.</b></li>
          <li><b>Name the navigation</b> with {c('aria-label')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
