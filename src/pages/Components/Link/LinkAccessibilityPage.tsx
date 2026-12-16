import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function LinkAccessibilityPage() {
  return (
    <ComponentPage
      name="Link"
      slug="link"
      description="Links are used to apply styles to hyperlink text"
      status="Experimental"
      source="src/components/atoms/Link"
      storybookId="atoms-link"
    >
      <p>
        Links are essential for navigation, and frustrating when they are not thought through. Screen readers expect links and
        buttons to behave differently. Use Link only to go to another location, page or file. For actions on the page, like
        opening a dialog or submitting a form, use a Button.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It renders a standard {c('<a href>')}, so it is in the tab order and works with Enter.</li>
          <li>It has a visible focus ring.</li>
          <li>With {c('inline')}, the link is underlined, so it is not told apart by color alone.</li>
          <li>With {c('external')}, the icon is hidden from assistive technology, and a text says that the link opens in a new tab.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Make the purpose clear from the text alone.</b> If you cannot tell where the link goes without the sentence
            around it, change the text. Avoid “read more” and “click here”.
          </li>
          <li>
            <b>Do not rely on {c('muted')}.</b> It changes only the look, not what assistive technology says. If links need
            to be told apart, say it in the text, or group them with a heading or a paragraph.
          </li>
          <li>
            <b>Keep the underline on links inside a text,</b> with {c('inline')}. A link inside a text needs an underline or at
            least 3:1 of contrast against the text around it, and 4.5:1 against the background.
          </li>
          <li>
            <b>Give an image link a text alternative.</b> The alt text of the image is the text of the link.
          </li>
          <li>
            <b>Include the visible text in the name.</b> If you use {c('aria-label')}, it must contain the visible text in
            full, and the sentence has to read well with both. It is best when the visible text and the name are the same.
          </li>
          <li>
            <b>Make links look like links,</b> not like buttons, except in rare cases like a call to action.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="target" title="Size and reflow">
        <ul>
          <li>A link that is alone, outside a sentence, has to be at least 1.5rem (24px) high and wide.</li>
          <li>The text has to reflow at 320px of width, and at 400% of zoom, with no horizontal scroll.</li>
          <li>It must not break the layout at 200% of text size or with custom text spacing.</li>
        </ul>
        <p>
          Link is an inline element: in a sentence it breaks across lines with the text. A link that is alone is not given a
          minimum size by the component. Put it in a container that is at least 24px, like a list item.
        </p>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Activating a link changes the URL. If it does not, it should be a Button.</li>
          <li>A muted link is not the only thing that tells links from text.</li>
          <li>The text of each link is descriptive.</li>
          <li>The link renders as {c('<a href="…">')}, and the content is the visible text.</li>
          <li>It is reached with Tab, has a visible focus, and is activated with Enter.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
