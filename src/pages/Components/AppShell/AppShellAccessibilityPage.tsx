import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AppShellAccessibilityPage() {
  return (
    <ComponentPage
      name="AppShell"
      slug="appshell"
      description="AppShell is the frame of an app: header, navigation and content"
      status="Experimental"
      source="src/components/templates/AppShell"
      storybookId="templates-appshell"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>Header, navigation and main are landmarks.</li>
          <li>{c('Tab')} first reaches “Skip to content”.</li>
          <li>The current destination is announced as the current page.</li>
          <li>On the rail, each icon has the name of the destination.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Do not add a second {c('main')}</b> inside it.</li>
          <li><b>Move focus or announce</b> the new page after navigating.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>Not tested with NVDA, JAWS or VoiceOver, nor on a real phone.</p>
      </DocsSection>
    </ComponentPage>
  )
}
