import { ArrowLeftRight, LayoutDashboard, PiggyBank } from 'lucide-react'
import { Code as InlineCode } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { UnderlineNav } from '../../../components/molecules/UnderlineNav/UnderlineNav.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <InlineCode size="md">{text}</InlineCode>

const IMPORT = "import { UnderlineNav } from './components/molecules/UnderlineNav/UnderlineNav.tsx'"
const ICONS = "import { ArrowLeftRight, LayoutDashboard, PiggyBank } from 'lucide-react'"

export function UnderlineNavOverviewPage() {
  return (
    <ComponentPage
      name="UnderlineNav"
      slug="underlinenav"
      description="UnderlineNav is used to display navigation in a horizontal tabbed format"
      status="Experimental"
      source="src/components/molecules/UnderlineNav"
      storybookId="molecules-underlinenav"
    >
      <p>
        UnderlineNav is a set of links that let people switch between two or more related views without leaving their
        context. Each item has its own URL. For tabs that only change a panel on the same page, use {c('UnderlinePanels')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Name the navigation with {c('aria-label')}, and add one {c('UnderlineNav.Item')} for each view. Mark the current
            one with {c('aria-current="page"')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultUnderlineNav"
            code={`<UnderlineNav aria-label="Account">
  <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
  <UnderlineNav.Item href="#transactions">Transactions</UnderlineNav.Item>
  <UnderlineNav.Item href="#goals">Goals</UnderlineNav.Item>
  <UnderlineNav.Item href="#budgets">Budgets</UnderlineNav.Item>
  <UnderlineNav.Item href="#reports">Reports</UnderlineNav.Item>
</UnderlineNav>`}
          >
            <UnderlineNav aria-label="Account">
              <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
              <UnderlineNav.Item href="#transactions">Transactions</UnderlineNav.Item>
              <UnderlineNav.Item href="#goals">Goals</UnderlineNav.Item>
              <UnderlineNav.Item href="#budgets">Budgets</UnderlineNav.Item>
              <UnderlineNav.Item href="#reports">Reports</UnderlineNav.Item>
            </UnderlineNav>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="router" title="With the router of the app">
          <p>
            Use {c('to')} instead of {c('href')} and the item follows the current route: it marks itself with{' '}
            {c('aria-current="page"')} when the route is its own. The match is exact. Pass {c('end={false}')} for an item
            that should stay active on the routes inside it. The docs of every component use this.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="RoutedUnderlineNav"
            code={`<UnderlineNav aria-label="UnderlineNav documentation">
  <UnderlineNav.Item to="/components/underlinenav">Overview</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/underlinenav/guidelines">Guidelines</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/underlinenav/accessibility">Accessibility</UnderlineNav.Item>
</UnderlineNav>`}
          >
            <UnderlineNav aria-label="UnderlineNav documentation">
              <UnderlineNav.Item to="/components/underlinenav">Overview</UnderlineNav.Item>
              <UnderlineNav.Item to="/components/underlinenav/guidelines">Guidelines</UnderlineNav.Item>
              <UnderlineNav.Item to="/components/underlinenav/accessibility">Accessibility</UnderlineNav.Item>
            </UnderlineNav>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="counters" title="With counters">
          <p>
            {c('counter')} shows a number next to the label, like the open issues. Load all the counters together and show
            them at once, so the layout does not shift many times. The counter is part of the name that a screen reader says.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="UnderlineNavWithCounters"
            code={`<UnderlineNav aria-label="Account with counters">
  <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
  <UnderlineNav.Item href="#transactions">Transactions</UnderlineNav.Item>
  <UnderlineNav.Item href="#goals" counter={4}>Goals</UnderlineNav.Item>
  <UnderlineNav.Item href="#budgets" counter={2}>Budgets</UnderlineNav.Item>
  <UnderlineNav.Item href="#reports">Reports</UnderlineNav.Item>
</UnderlineNav>`}
          >
            <UnderlineNav aria-label="Account with counters">
              <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
              <UnderlineNav.Item href="#transactions">Transactions</UnderlineNav.Item>
              <UnderlineNav.Item href="#goals" counter={4}>Goals</UnderlineNav.Item>
              <UnderlineNav.Item href="#budgets" counter={2}>Budgets</UnderlineNav.Item>
              <UnderlineNav.Item href="#reports">Reports</UnderlineNav.Item>
            </UnderlineNav>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="leading-visuals" title="With leading icons">
          <p>
            {c('leadingVisual')} puts an icon before the label. Use icons that are consistent and meaningful, and either on
            all the items or on none. The icon is decoration and is hidden from screen readers, so the label has to carry
            the meaning.
          </p>
          <CodeExample
            imports={[ICONS, IMPORT]}
            name="UnderlineNavWithIcons"
            code={`<UnderlineNav aria-label="Account with icons">
  <UnderlineNav.Item href="#overview" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineNav.Item>
  <UnderlineNav.Item href="#transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineNav.Item>
  <UnderlineNav.Item href="#goals" leadingVisual={PiggyBank}>Goals</UnderlineNav.Item>
</UnderlineNav>`}
          >
            <UnderlineNav aria-label="Account with icons">
              <UnderlineNav.Item href="#overview" aria-current="page" leadingVisual={LayoutDashboard}>Overview</UnderlineNav.Item>
              <UnderlineNav.Item href="#transactions" leadingVisual={ArrowLeftRight}>Transactions</UnderlineNav.Item>
              <UnderlineNav.Item href="#goals" leadingVisual={PiggyBank}>Goals</UnderlineNav.Item>
            </UnderlineNav>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="overflow" title="When the items do not fit">
          <p>
            The items never scroll sideways. The ones that do not fit go to a {c('…')} menu, from the last one. The current
            page never goes into the menu: if it would, it trades places with the last visible item. The box below is 20rem
            wide, to force it.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="OverflowingUnderlineNav"
            code={`<UnderlineNav aria-label="Account, many items">
  <UnderlineNav.Item to="/components/underlinenav">Overview</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/button">Transactions</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/select" counter={4}>Goals</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/radio">Budgets</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/checkbox">Reports</UnderlineNav.Item>
  <UnderlineNav.Item to="/components/textarea">Settings</UnderlineNav.Item>
</UnderlineNav>`}
          >
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <UnderlineNav aria-label="Account, many items">
                <UnderlineNav.Item to="/components/underlinenav">Overview</UnderlineNav.Item>
                <UnderlineNav.Item to="/components/button">Transactions</UnderlineNav.Item>
                <UnderlineNav.Item to="/components/select" counter={4}>Goals</UnderlineNav.Item>
                <UnderlineNav.Item to="/components/radio">Budgets</UnderlineNav.Item>
                <UnderlineNav.Item to="/components/checkbox">Reports</UnderlineNav.Item>
                <UnderlineNav.Item to="/components/textarea">Settings</UnderlineNav.Item>
              </UnderlineNav>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="underlinenav-props" title="UnderlineNav">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), 'Required', 'The name of the navigation landmark. It has to be unique on the page.'],
              [c('children'), c('UnderlineNav.Item[]'), 'Required', 'The items.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item-props" title="UnderlineNav.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('string'), 'Required', 'The label. In the overflow menu, only text fits.'],
              [c('to'), c('string'), '–', 'The path, for the router of the app. The item marks itself as current.'],
              [c('href'), c('string'), '–', 'The URL of a plain link.'],
              [c('aria-current'), c("'page' | 'location'"), '–', 'Marks the current item of a plain link. Use "location" for a place inside the page.'],
              [c('end'), c('boolean'), c('true'), 'With to: active only on the exact route. Pass false to include the routes inside it.'],
              [c('counter'), c('number | string'), '–', 'A number next to the label.'],
              [c('leadingVisual'), c('LucideIcon'), '–', 'An icon before the label.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="not-built" title="Not in Breu yet">
        <p>
          The Primer component also has {c('variant')} (inset or flush), {c('loadingCounters')}, {c('hideIconsBreakpoint')},
          {' '}{c('onSelect')}, an {c('as')} prop to render another component, and scroll arrows on touch screens. Breu has
          none of these. For the router, use {c('to')}.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
