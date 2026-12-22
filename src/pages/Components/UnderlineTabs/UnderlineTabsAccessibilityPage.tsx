import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function UnderlineTabsAccessibilityPage() {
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
        The semantics follow the form: a set of links is a navigation, and a set of tabs is a tablist. The items decide which
        one is rendered, so each form gets the right roles.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <DocsSubsection id="built-in-links" title="Links">
          <ul>
            <li>It is a {c('nav')} landmark. {c('aria-label')} gives it a name, and it is required.</li>
            <li>The items are a {c('ul')}, and each one is a link inside its own {c('li')}.</li>
            <li>The current item has {c('aria-current')}: {c('"page"')} for a page, and {c('"location"')} for a place inside it. With {c('to')} it is automatic.</li>
            <li>Nothing scrolls sideways. The items that do not fit go to a {c('button')} with {c('aria-expanded')}, named “More … items”.</li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="built-in-tabs" title="Tabs">
          <ul>
            <li>The roles are tablist, tab and tabpanel, each tab linked to its panel.</li>
            <li>Only the open tab is reached with {c('Tab')}; the arrows move between tabs, and {c('Home')} and {c('End')} go to the first and the last.</li>
            <li>The tab opens when it receives focus by the arrows.</li>
            <li>The panel is reached with {c('Tab')} after the tabs.</li>
            <li>The other panels stay hidden from screen readers.</li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="built-in-both" title="Both">
          <ul>
            <li>The counter is part of the text of the item, so a screen reader says it with the label.</li>
            <li>The icons are decoration, and hidden from assistive technology.</li>
            <li>The current item is not marked by the line alone: its text is stronger, which has more contrast.</li>
            <li>The items are at least 1.5rem (24px) high, and 2.75rem on touch screens. They have a visible focus ring.</li>
          </ul>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Name the set</b> with {c('aria-label')}, like “Account”. For links, it has to be unique on the page.</li>
          <li><b>Give each item a clear label.</b> The label of a link has to include the text that people see.</li>
          <li><b>Use only decorative icons.</b> They cannot have a description, so they cannot carry the meaning.</li>
          <li>
            <b>Mark the current link.</b> With {c('to')} the router does it. With {c('href')}, set {c('aria-current')} yourself.
          </li>
          <li><b>Keep one Panel for each tab,</b> in the same order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsSubsection id="keyboard-links" title="Links">
          <DocsTable
            columns={['Key', 'Description']}
            rows={[
              ['Tab', 'Moves focus to the next item. After the last one, to the overflow button, when there is one.'],
              ['Enter', 'Activates the focused item.'],
            ]}
          />
          <p>The arrow keys do not move between links. This is the native behavior of links.</p>
        </DocsSubsection>
        <DocsSubsection id="keyboard-tabs" title="Tabs">
          <DocsTable
            columns={['Key', 'Description']}
            rows={[
              ['Tab', 'Moves focus to the open tab, then to its panel.'],
              ['Arrow Right, Arrow Left', 'Moves to the next or the previous tab and opens it. It goes around at the ends.'],
              ['Home, End', 'Moves to the first or the last tab and opens it.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Links: the container is a {c('nav')} with a name, and the items are a list of links.</li>
          <li>Links: the current item has {c('aria-current')} with the right value.</li>
          <li>Links: nothing scrolls sideways at 320px of width. The items that do not fit are in a menu, and its control is a button whose {c('aria-expanded')} follows its state.</li>
          <li>Tabs: the container is a {c('tablist')} with a name, and each tab controls its panel.</li>
          <li>Tabs: the arrows, Home and End move and open the tabs, and Tab goes from the open tab to its panel.</li>
          <li>An item with a counter says the counter with its label.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>The component has not been tested with NVDA, JAWS or VoiceOver.</p>
      </DocsSection>
    </ComponentPage>
  )
}
