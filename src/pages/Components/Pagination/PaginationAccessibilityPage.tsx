import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function PaginationAccessibilityPage() {
  return (
    <ComponentPage
      name="Pagination"
      slug="pagination"
      description="Pagination is a horizontal set of links to navigate paginated content"
      status="Experimental"
      source="src/components/molecules/Pagination"
      storybookId="molecules-pagination"
    >
      <p>Pagination gives people a structured set of links to move through paginated content.</p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a {c('nav')} landmark with the name “Pagination”. Use {c('aria-label')} to change it, for example when the page has two.</li>
          <li>The links are a list, and each one has an {c('aria-label')} like “Page 3”, “Previous page” or “Next page”.</li>
          <li>The current page has {c('aria-current="page"')}, and a filled background that is more than 3:1 against the surface.</li>
          <li>The arrows are decoration and hidden from assistive technology. So is the “…”.</li>
          <li>The links are at least 1.5rem (24px) high and wide, and 2.75rem on touch screens.</li>
          <li>They have a visible focus ring, and the text has at least 4.5:1 of contrast.</li>
          <li>On a narrow screen, the page links break into more lines. There is no horizontal scroll.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Do not hide the page links on narrow screens.</b> Content available on wide screens must also be available on
            narrow ones. Breu has no responsive {c('showPages')} for this reason.
          </li>
          <li>
            <b>Move focus when the content changes in place.</b> If {c('onPageChange')} loads new items without reloading the
            page, move focus to the start of the new content, so keyboard users reach it and screen reader users do not miss
            it. The component does not do this for you.
          </li>
          <li>
            <b>When the page reloads, do nothing.</b> With {c('hrefBuilder')} and a normal navigation, the browser handles focus.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <ul>
          <li>Tab moves to each page link, and to Previous and Next.</li>
          <li>Enter activates a link. Space activates the button version.</li>
          <li>Previous and Next are disabled at the ends, so Tab skips them.</li>
        </ul>
        <p>This is the native behavior of links and buttons. It was not tested in a browser yet.</p>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>If the page links show on wide screens, they also show on narrow ones.</li>
          <li>If content is added in place, keyboard users reach it and screen reader users do not miss it.</li>
          <li>For a normal navigation or a reload, there is no focus management.</li>
          <li>The component is a navigation landmark with a name.</li>
          <li>The current page has {c('aria-current="page"')}.</li>
          <li>Nothing scrolls sideways at 320px of width, and each link is at least 24 by 24px.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
