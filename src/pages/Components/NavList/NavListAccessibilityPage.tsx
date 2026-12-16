import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function NavListAccessibilityPage() {
  return (
    <ComponentPage
      name="NavList"
      slug="navlist"
      description="NavList renders a vertical list of navigation links"
      status="Experimental"
      source="src/components/molecules/NavList"
      storybookId="molecules-navlist"
    >
      <p>
        A NavList must always have an accessible name, even when it is hidden to the eye. The simplest way is the{' '}
        {c('NavList.Heading')}. Its items are links, and they must never hold buttons or other clickable elements.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a {c('nav')} landmark with an unordered list inside.</li>
          <li>
            The {c('NavList.Heading')} gives the {c('nav')} its name by {c('aria-labelledby')}. A custom {c('aria-label')} or{' '}
            {c('aria-labelledby')} takes the place of it.
          </li>
          <li>
            The titles of the groups are headings one level below the {c('NavList.Heading')}: h3 under h2, and h4 under h3. Without
            a heading they are h3. Each group is a list named by its title.
          </li>
          <li>
            An item with {c('to')} gets {c('aria-current="page"')} on its own route. With {c('href')}, you set {c('aria-current')}.
            The current item also has a different background and a stronger weight, not only a color.
          </li>
          <li>
            An item with a {c('NavList.SubNav')} is a {c('button')} with {c('aria-expanded')} and {c('aria-controls')}. The
            children are a list inside the same list item.
          </li>
          <li>The icons are decorative and hidden from assistive technology.</li>
          <li>The items have a focus ring, a height of 2rem and at least 4.5:1 of contrast on the text.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <ul>
          <li>{c('Tab')} moves focus to each item, in the visual order, including the items inside an open SubNav.</li>
          <li>{c('Enter')} follows the link, or opens and closes an item that has a SubNav. {c('Space')} also toggles the SubNav.</li>
          <li>Focus is never trapped, and a closed SubNav is not in the tab order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Always name the navigation.</b> Use a Heading, an {c('aria-label')} or an {c('aria-labelledby')}.
          </li>
          <li>
            <b>Keep the heading levels in order.</b> The Heading is h2 or h3, never h1.
          </li>
          <li>
            <b>Write texts that make sense alone.</b> The icons are not announced.
          </li>
          <li>
            <b>One current item at a time.</b> With {c('href')}, mark only the page that is open.
          </li>
          <li>
            <b>Keep the labels at narrow widths.</b> The text that shows on a wide screen must not be hidden or cut on a narrow one.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The component is a navigation landmark with a name, and the items are links with a name.</li>
          <li>The current item has {c('aria-current')}.</li>
          <li>An item with a SubNav has {c('aria-expanded')}, and the children are hidden when it is closed.</li>
          <li>The heading levels keep the hierarchy of the page.</li>
          <li>Every item can be reached and used with the keyboard alone. This was not tested in a browser yet.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
