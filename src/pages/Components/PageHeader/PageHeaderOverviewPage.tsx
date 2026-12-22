import { Plus, Wallet } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { PageHeader } from '../../../components/organisms/PageHeader/PageHeader.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { exampleParts } from '../exampleSource.ts'
import { AccountHeader } from './AccountHeader.tsx'
import accountSource from './AccountHeader.tsx?raw'

const c = (text: string) => <Code size="md">{text}</Code>
const full = { width: '100%' } as const

export function PageHeaderOverviewPage() {
  return (
    <ComponentPage
      name="PageHeader"
      slug="pageheader"
      description="PageHeader is the top of a page: where people are and what they can do there"
      status="Ready"
      source="src/components/organisms/PageHeader"
      storybookId="organisms-pageheader"
    >
      <p>Use one at the top of each page. The parts are optional, except the title.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Title and actions">
          <p>The page title, with a caption above and the actions beside. In a narrow space the actions go below.</p>
          <CodeExample imports={["import { Plus } from 'lucide-react'", "import { Button } from './components/atoms/Button/Button.tsx'", "import { PageHeader } from './components/organisms/PageHeader/PageHeader.tsx'"]} name="PageTop" code={`<PageHeader>
  <PageHeader.Context>December 2026</PageHeader.Context>
  <PageHeader.Title as="h2">Overview</PageHeader.Title>
  <PageHeader.Actions>
    <Button variant="primary" leadingVisual={Plus}>New entry</Button>
  </PageHeader.Actions>
</PageHeader>`}>
            <div style={full}>
              <PageHeader>
                <PageHeader.Context>December 2026</PageHeader.Context>
                <PageHeader.Title as="h2">Overview</PageHeader.Title>
                <PageHeader.Actions>
                  <Button variant="primary" leadingVisual={Plus}>New entry</Button>
                </PageHeader.Actions>
              </PageHeader>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="parent" title="Inside another page">
          <p>{c('ParentLink')} goes one level up. {c('trailingVisual')} fits a status.</p>
          <CodeExample imports={["import { Wallet } from 'lucide-react'", "import { Button } from './components/atoms/Button/Button.tsx'", "import { Label } from './components/atoms/Label/Label.tsx'", "import { PageHeader } from './components/organisms/PageHeader/PageHeader.tsx'"]} name="DetailTop" code={`<PageHeader border>
  <PageHeader.ParentLink to="/components">Accounts</PageHeader.ParentLink>
  <PageHeader.Title as="h2" size="md" leadingVisual={Wallet} trailingVisual={<Label variant="success">Active</Label>}>
    Checking account
  </PageHeader.Title>
  <PageHeader.Description>Everything that goes in and out of this account.</PageHeader.Description>
  <PageHeader.Actions>
    <Button>Export</Button>
  </PageHeader.Actions>
</PageHeader>`}>
            <div style={full}>
              <PageHeader border>
                <PageHeader.ParentLink to="/components">Accounts</PageHeader.ParentLink>
                <PageHeader.Title as="h2" size="md" leadingVisual={Wallet} trailingVisual={<Label variant="success">Active</Label>}>
                  Checking account
                </PageHeader.Title>
                <PageHeader.Description>Everything that goes in and out of this account.</PageHeader.Description>
                <PageHeader.Actions>
                  <Button>Export</Button>
                </PageHeader.Actions>
              </PageHeader>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="data" title="Filling it with data">
          <p>
            The header of a record, like an account. The status picks a {c('Label')}, the date goes through {c('Intl')}, and the
            description only shows when there is one.
          </p>
          <CodeExample {...exampleParts(accountSource)}>
            <div style={full}>
              <AccountHeader />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="navigation" title="With views">
          <p>{c('Navigation')} holds the views of the page, with UnderlineTabs.</p>
          <CodeExample imports={["import { UnderlineTabs } from './components/molecules/UnderlineTabs/UnderlineTabs.tsx'", "import { PageHeader } from './components/organisms/PageHeader/PageHeader.tsx'"]} name="ViewsTop" code={`<PageHeader>
  <PageHeader.Title as="h2" size="md">Transactions</PageHeader.Title>
  <PageHeader.Navigation>
    <UnderlineTabs aria-label="Transaction views">
      <UnderlineTabs.Item to="/components/pageheader">All</UnderlineTabs.Item>
      <UnderlineTabs.Item to="/components">Pending</UnderlineTabs.Item>
    </UnderlineTabs>
  </PageHeader.Navigation>
</PageHeader>`}>
            <div style={full}>
              <PageHeader>
                <PageHeader.Title as="h2" size="md">Transactions</PageHeader.Title>
                <PageHeader.Navigation>
                  <UnderlineTabs aria-label="Transaction views">
                    <UnderlineTabs.Item to="/components/pageheader">All</UnderlineTabs.Item>
                    <UnderlineTabs.Item to="/components">Pending</UnderlineTabs.Item>
                  </UnderlineTabs>
                </PageHeader.Navigation>
              </PageHeader>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("border"), c("boolean"), c("false"), "PageHeader. Line below."],
            [c("to"), c("string"), c("–"), "ParentLink."],
            [c("as"), c("'h1' | 'h2' | 'h3'"), c("h1"), "Title. Level."],
            [c("size"), c("'sm' | 'md' | 'lg'"), c("lg"), "Title. Size."],
            [c("leadingVisual"), c("Icon component"), c("–"), "Title."],
            [c("trailingVisual"), c("ReactNode"), c("–"), "Title."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
