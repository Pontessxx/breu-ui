import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

export function AppShellGuidelinesPage() {
  return (
    <ComponentPage
      name="AppShell"
      slug="appshell"
      description="AppShell is the frame of an app: header, navigation and content"
      status="Experimental"
      source="src/components/templates/AppShell"
      storybookId="templates-appshell"
    >
      <DocsSection id="destinations" title="Destinations">
        <ul>
          <li>Keep the same destinations and order at every width.</li>
          <li>Put the most used first: on a phone, the first ones stay in view.</li>
          <li>Use short names, one word when possible.</li>
        </ul>
      </DocsSection>

      <DocsSection id="action" title="Main action">
        <ul>
          <li>One per app, like adding an entry.</li>
          <li>Actions of one page go in its PageHeader.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
