import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function UnderlineNavAccessibilityPage() {
  return (
    <ComponentPage
      name="UnderlineNav"
      slug="underlinenav"
      description="UnderlineNav is used to display navigation in a horizontal tabbed format"
      status="Experimental"
      source="src/components/molecules/UnderlineNav"
      storybookId="molecules-underlinenav"
    >
      <p>UnderlineNav gives people a structured set of links to go to pages of content.</p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a {c('nav')} landmark. {c('aria-label')} gives it a name, and it is required.</li>
          <li>The items are a {c('ul')}, and each one is a link inside its own {c('li')}.</li>
          <li>The current item has {c('aria-current')}: {c('"page"')} for a page, and {c('"location"')} for a place inside it. With {c('to')} it is automatic.</li>
          <li>The counter is part of the text of the link, so a screen reader says it with the label.</li>
          <li>The icons are decoration, and hidden from assistive technology.</li>
          <li>The current item is not marked by the line alone: its text is stronger, which has more contrast.</li>
          <li>The items are at least 1.5rem (24px) high, and 2.75rem on touch screens. They have a visible focus ring.</li>
          <li>
            Nothing scrolls sideways. The items that do not fit go to a {c('button')} with {c('aria-expanded')}, named “More … items”.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Give the navigation a name</b> that describes it, like “Repository”. It has to be unique on the page.</li>
          <li><b>Give each link a clear label.</b> The label of a link has to include the text that people see.</li>
          <li><b>Use only decorative icons.</b> They cannot have a description, so they cannot carry the meaning.</li>
          <li>
            <b>Mark the current item.</b> With {c('to')} the router does it. With {c('href')}, set {c('aria-current')} yourself.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Moves focus to the next item. After the last one, to the overflow button, when there is one.'],
            ['Enter', 'Activates the focused item.'],
          ]}
        />
        <p>
          The arrow keys do not move between the items. This is the native behavior of links. It was not tested in a browser
          yet, and neither was the overflow menu.
        </p>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The container is a {c('nav')} with a name, and the items are a list of links.</li>
          <li>The current item has {c('aria-current')} with the right value.</li>
          <li>A link with a counter says the counter with its label.</li>
          <li>Every item is reached with Tab and activated with Enter.</li>
          <li>Nothing scrolls sideways at 320px of width. The items that do not fit are in a menu.</li>
          <li>The overflow control is a button, and {c('aria-expanded')} follows its state.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
