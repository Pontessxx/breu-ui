import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { ScreenPreview } from './ScreenPreview.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const IMPORT = "import { AppShell } from './components/templates/AppShell/AppShell.tsx'"
const full = { width: '100%' } as const

export function AppShellOverviewPage() {
  return (
    <ComponentPage
      name="AppShell"
      slug="appshell"
      description="AppShell is the frame of an app: header, navigation and content"
      status="Experimental"
      source="src/components/templates/AppShell"
      storybookId="templates-appshell"
    >
      <p>
        One per app. The navigation changes shape with the screen, and your pages stay the same.{' '}
        <Link to="/examples/appshell">Open the full example</Link> and resize the window.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="desktop" title="Desktop">
          <p>From 1024px: a sidebar of 240px, with the main action on top.</p>
          <CodeExample imports={[IMPORT]} name="App" code={`<AppShell>
  <AppShell.Header>…</AppShell.Header>
  <AppShell.Nav>
    <AppShell.NavAction>New entry</AppShell.NavAction>
    <AppShell.NavItem to="/" icon={LayoutDashboard}>Overview</AppShell.NavItem>
    <AppShell.NavItem to="/transactions" icon={ArrowLeftRight}>Activity</AppShell.NavItem>
  </AppShell.Nav>
  <AppShell.Main>
    <Container>…</Container>
  </AppShell.Main>
</AppShell>`}>
            <div style={full}>
              <ScreenPreview width={1200} height={700} title="AppShell on a desktop" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="tablet" title="Tablet">
          <p>From 768px: a rail of 64px with icons only. The name shows in a tooltip.</p>
          <ScreenPreview width={800} height={600} title="AppShell on a tablet" />
        </DocsSubsection>

        <DocsSubsection id="phone" title="Phone">
          <p>
            Below 768px: a bottom bar with up to 5 places, the main action in the center. The destinations that do not fit go
            into “More”.
          </p>
          <ScreenPreview width={390} height={700} title="AppShell on a phone" />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Parts">
        <DocsTable
          columns={['Name', 'Props', 'Description']}
          rows={[
            [c('AppShell.Header'), '–', 'Sticky, 56px on a phone and 64px above.'],
            [c('AppShell.Search'), c('label'), 'The search of the header. A field on wide screens; an icon that opens it full screen on a phone.'],
            [c('AppShell.Nav'), c('aria-label'), 'Sidebar, rail or bottom bar.'],
            [c('AppShell.NavItem'), c('to, icon, end'), 'A destination. end marks only the exact address.'],
            [c('AppShell.NavAction'), c('icon, onClick'), 'The main action of the app. At most one.'],
            [c('AppShell.Main'), '–', 'The content.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
