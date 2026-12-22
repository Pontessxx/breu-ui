import { ArrowLeftRight, Layers, LayoutDashboard, PiggyBank, Receipt, Wallet } from 'lucide-react'
import { Code as InlineCode } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { exampleParts } from '../exampleSource.ts'
import { ControlledTabs } from './ControlledTabs.tsx'
import controlledSource from './ControlledTabs.tsx?raw'
import { TransactionTabs } from './TransactionTabs.tsx'
import transactionSource from './TransactionTabs.tsx?raw'

const c = (text: string) => <InlineCode size="md">{text}</InlineCode>
const full = { width: '100%' } as const

const IMPORT = "import { UnderlineTabs } from './components/molecules/UnderlineTabs/UnderlineTabs.tsx'"
const ICONS = "import { ArrowLeftRight, LayoutDashboard, PiggyBank } from 'lucide-react'"

export function UnderlineTabsOverviewPage() {
  return (
    <ComponentPage
      name="UnderlineTabs"
      slug="underlinetabs"
      description="UnderlineTabs are titles in a row, with a line under the current one. They link to pages or swap the content of the same page"
      status="Ready"
      source="src/components/molecules/UnderlineTabs"
      storybookId="molecules-underlinetabs"
    >
      <p>
        UnderlineTabs has two forms, and the items decide which one it takes. Items with {c('to')} or {c('href')} are{' '}
        <b>links</b>: each one leads to a page with its own address, and the set is a navigation. Items with no address are{' '}
        <b>tabs</b>: each one opens a {c('UnderlineTabs.Panel')} in the same page. To change how the same data is shown, like a
        list or a board, use {c('SegmentedControl')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="links" title="Links">
          <p>
            An item with {c('href')} is a regular link. Name the set with {c('aria-label')}, and add one{' '}
            {c('UnderlineTabs.Item')} for each view. Mark the current one with {c('aria-current="page"')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultLinks"
            code={`<UnderlineTabs aria-label="Account">
  <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#transactions">Transactions</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#goals">Goals</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#budgets">Budgets</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#reports">Reports</UnderlineTabs.Item>
</UnderlineTabs>`}
          >
            <UnderlineTabs aria-label="Account">
              <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#transactions">Transactions</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#goals">Goals</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#budgets">Budgets</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#reports">Reports</UnderlineTabs.Item>
            </UnderlineTabs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="links-router" title="With the router of the app">
          <p>
            Use {c('to')} instead of {c('href')} and the item follows the current route: it marks itself with{' '}
            {c('aria-current="page"')} when the route is its own. The match is exact. Pass {c('end={false}')} for an item
            that should stay active on the routes inside it. The docs of every component use this.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="RoutedLinks"
            code={`<UnderlineTabs aria-label="UnderlineTabs documentation">
  <UnderlineTabs.Item to="/components/underlinetabs">Overview</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/underlinetabs/guidelines">Guidelines</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/underlinetabs/accessibility">Accessibility</UnderlineTabs.Item>
</UnderlineTabs>`}
          >
            <UnderlineTabs aria-label="UnderlineTabs documentation">
              <UnderlineTabs.Item to="/components/underlinetabs">Overview</UnderlineTabs.Item>
              <UnderlineTabs.Item to="/components/underlinetabs/guidelines">Guidelines</UnderlineTabs.Item>
              <UnderlineTabs.Item to="/components/underlinetabs/accessibility">Accessibility</UnderlineTabs.Item>
            </UnderlineTabs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="links-counters" title="Counters">
          <p>
            {c('counter')} shows a number next to the label, like the open requests. Load all the counters together and show
            them at once, so the layout does not shift many times. The counter is part of the name that a screen reader says.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="LinksWithCounters"
            code={`<UnderlineTabs aria-label="Account with counters">
  <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#transactions">Transactions</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#goals" counter={4}>Goals</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#budgets" counter={2}>Budgets</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#reports">Reports</UnderlineTabs.Item>
</UnderlineTabs>`}
          >
            <UnderlineTabs aria-label="Account with counters">
              <UnderlineTabs.Item href="#overview" aria-current="page">Overview</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#transactions">Transactions</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#goals" counter={4}>Goals</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#budgets" counter={2}>Budgets</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#reports">Reports</UnderlineTabs.Item>
            </UnderlineTabs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="links-icons" title="Leading icons">
          <p>
            {c('leadingVisual')} puts an icon before the label. Use icons that are consistent and meaningful, and either on
            all the items or on none. The icon is decoration and is hidden from screen readers, so the label has to carry
            the meaning.
          </p>
          <CodeExample
            imports={[ICONS, IMPORT]}
            name="LinksWithIcons"
            code={`<UnderlineTabs aria-label="Account with icons">
  <UnderlineTabs.Item href="#overview" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineTabs.Item>
  <UnderlineTabs.Item href="#goals" leadingVisual={PiggyBank}>Goals</UnderlineTabs.Item>
</UnderlineTabs>`}
          >
            <UnderlineTabs aria-label="Account with icons">
              <UnderlineTabs.Item href="#overview" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineTabs.Item>
              <UnderlineTabs.Item href="#goals" leadingVisual={PiggyBank}>Goals</UnderlineTabs.Item>
            </UnderlineTabs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="links-overflow" title="When the items do not fit">
          <p>
            The items never scroll sideways. The ones that do not fit go to a {c('…')} menu, from the last one. The current
            page never goes into the menu: if it would, it trades places with the last visible item. The box below is 20rem
            wide, to force it.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="OverflowingLinks"
            code={`<UnderlineTabs aria-label="Account, many items">
  <UnderlineTabs.Item to="/components/underlinetabs">Overview</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/button">Transactions</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/select" counter={4}>Goals</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/radio">Budgets</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/checkbox">Reports</UnderlineTabs.Item>
  <UnderlineTabs.Item to="/components/textarea">Settings</UnderlineTabs.Item>
</UnderlineTabs>`}
          >
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <UnderlineTabs aria-label="Account, many items">
                <UnderlineTabs.Item to="/components/underlinetabs">Overview</UnderlineTabs.Item>
                <UnderlineTabs.Item to="/components/button">Transactions</UnderlineTabs.Item>
                <UnderlineTabs.Item to="/components/select" counter={4}>Goals</UnderlineTabs.Item>
                <UnderlineTabs.Item to="/components/radio">Budgets</UnderlineTabs.Item>
                <UnderlineTabs.Item to="/components/checkbox">Reports</UnderlineTabs.Item>
                <UnderlineTabs.Item to="/components/textarea">Settings</UnderlineTabs.Item>
              </UnderlineTabs>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="tabs" title="Tabs">
          <p>An item with no address is a tab. The first item opens the first Panel, and so on. Put all the items first, then the panels.</p>
          <CodeExample imports={["import { UnderlineTabs } from './components/molecules/UnderlineTabs/UnderlineTabs.tsx'"]} name="TransactionTabsExample" code={`<UnderlineTabs aria-label="Transactions">
  <UnderlineTabs.Item>All</UnderlineTabs.Item>
  <UnderlineTabs.Item>Pending</UnderlineTabs.Item>
  <UnderlineTabs.Item>Cancelled</UnderlineTabs.Item>
  <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>12 transactions waiting for payment.</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>Nothing cancelled yet.</UnderlineTabs.Panel>
</UnderlineTabs>`}>
            <div style={full}>
              <UnderlineTabs aria-label="Transactions">
                <UnderlineTabs.Item>All</UnderlineTabs.Item>
                <UnderlineTabs.Item>Pending</UnderlineTabs.Item>
                <UnderlineTabs.Item>Cancelled</UnderlineTabs.Item>
                <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>12 transactions waiting for payment.</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>Nothing cancelled yet.</UnderlineTabs.Panel>
              </UnderlineTabs>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="tabs-data" title="Filling it with data">
          <p>
            Keep a list of views, each with its items. One {c('map')} makes the tabs and another makes the panels, so both follow
            the same order.
          </p>
          <CodeExample {...exampleParts(transactionSource)}>
            <div style={full}>
              <TransactionTabs />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="tabs-icons-counters" title="Icons and counters">
          <p>{c('leadingVisual')} and {c('counter')} go on each tab. The counter of the open tab is filled.</p>
          <CodeExample imports={["import { Layers, Receipt, Wallet } from 'lucide-react'", "import { UnderlineTabs } from './components/molecules/UnderlineTabs/UnderlineTabs.tsx'"]} name="TabsWithIconsAndCounters" code={`<UnderlineTabs aria-label="Transactions by state">
  <UnderlineTabs.Item leadingVisual={Layers} counter={24}>All</UnderlineTabs.Item>
  <UnderlineTabs.Item leadingVisual={Receipt} counter={12}>Pending</UnderlineTabs.Item>
  <UnderlineTabs.Item leadingVisual={Wallet} counter={5}>Paid</UnderlineTabs.Item>
  <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>12 transactions waiting for payment.</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>5 transactions already paid.</UnderlineTabs.Panel>
</UnderlineTabs>`}>
            <div style={full}>
              <UnderlineTabs aria-label="Transactions by state">
                <UnderlineTabs.Item leadingVisual={Layers} counter={24}>All</UnderlineTabs.Item>
                <UnderlineTabs.Item leadingVisual={Receipt} counter={12}>Pending</UnderlineTabs.Item>
                <UnderlineTabs.Item leadingVisual={Wallet} counter={5}>Paid</UnderlineTabs.Item>
                <UnderlineTabs.Panel>24 transactions in total.</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>12 transactions waiting for payment.</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>5 transactions already paid.</UnderlineTabs.Panel>
              </UnderlineTabs>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="tabs-scroll" title="Many tabs">
          <p>When they do not fit, the tabs scroll sideways, with no visible bar. The open tab is brought into view.</p>
          <CodeExample imports={["import { UnderlineTabs } from './components/molecules/UnderlineTabs/UnderlineTabs.tsx'"]} name="ManyTabs" code={`<UnderlineTabs aria-label="Months">
  <UnderlineTabs.Item>January</UnderlineTabs.Item>
  <UnderlineTabs.Item>February</UnderlineTabs.Item>
  <UnderlineTabs.Item>March</UnderlineTabs.Item>
  <UnderlineTabs.Item>April</UnderlineTabs.Item>
  <UnderlineTabs.Item>May</UnderlineTabs.Item>
  <UnderlineTabs.Item>June</UnderlineTabs.Item>
  <UnderlineTabs.Panel>January</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>February</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>March</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>April</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>May</UnderlineTabs.Panel>
  <UnderlineTabs.Panel>June</UnderlineTabs.Panel>
</UnderlineTabs>`}>
            <div style={full}>
              <UnderlineTabs aria-label="Months">
                <UnderlineTabs.Item>January</UnderlineTabs.Item>
                <UnderlineTabs.Item>February</UnderlineTabs.Item>
                <UnderlineTabs.Item>March</UnderlineTabs.Item>
                <UnderlineTabs.Item>April</UnderlineTabs.Item>
                <UnderlineTabs.Item>May</UnderlineTabs.Item>
                <UnderlineTabs.Item>June</UnderlineTabs.Item>
                <UnderlineTabs.Panel>January</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>February</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>March</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>April</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>May</UnderlineTabs.Panel>
                <UnderlineTabs.Panel>June</UnderlineTabs.Panel>
              </UnderlineTabs>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="tabs-controlled" title="You keep the state">
          <p>Pass {c('selectedIndex')} and {c('onSelect')} to know which tab is open, or to open one from outside.</p>
          <CodeExample {...exampleParts(controlledSource)}>
            <div style={full}>
              <ControlledTabs />
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="underlinetabs-props" title="UnderlineTabs">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), 'Required', 'The name of the set. For links, it has to be unique on the page.'],
              [c('children'), c('UnderlineTabs.Item[]'), 'Required', 'The items. For tabs, all the items first, then one Panel for each.'],
              [c('selectedIndex'), c('number'), '–', 'Tabs only. The open tab, when you keep the state.'],
              [c('defaultSelectedIndex'), c('number'), c('0'), 'Tabs only. The tab that opens first.'],
              [c('onSelect'), c('(index: number) => void'), '–', 'Tabs only. Called when the tab changes.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item-props" title="UnderlineTabs.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('string'), 'Required', 'The label. In the overflow menu of a set of links, only text fits.'],
              [c('to'), c('string'), '–', 'Makes it a link for the router of the app. The item marks itself as current.'],
              [c('href'), c('string'), '–', 'Makes it a plain link.'],
              [c('aria-current'), c("'page' | 'location'"), '–', 'Marks the current item of a plain link. Use "location" for a place inside the page.'],
              [c('end'), c('boolean'), c('true'), 'With to: active only on the exact route. Pass false to include the routes inside it.'],
              [c('counter'), c('number | string'), '–', 'A number next to the label.'],
              [c('leadingVisual'), c('Icon component'), '–', 'An icon before the label.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="panel-props" title="UnderlineTabs.Panel">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[[c('children'), c('ReactNode'), 'Required', 'What shows while its tab is open. The nth Panel goes with the nth Item.']]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer navigation also has {c('variant')} (inset or flush), {c('loadingCounters')}, {c('hideIconsBreakpoint')}, an{' '}
          {c('as')} prop to render another component, and scroll arrows on touch screens. Breu has none of these. For the
          router, use {c('to')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
