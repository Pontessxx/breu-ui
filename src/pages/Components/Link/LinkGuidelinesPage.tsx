import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function LinkGuidelinesPage() {
  return (
    <ComponentPage
      name="Link"
      slug="link"
      description="Links are used to apply styles to hyperlink text"
      status="Experimental"
      source="src/components/atoms/Link"
      storybookId="atoms-link"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>Links let people move between pages or resources. They work inside a text or alone.</li>
          <li>A link takes people to a new place or to new content. Do not use a link to trigger an action.</li>
          <li>Keep the text short: a few words at most.</li>
        </ul>
      </DocsSection>

      <DocsSection id="link-or-button" title="Link or Button">
        <p>Links navigate. Buttons trigger actions. The question is what happens when it is activated.</p>
        <DoDont
          do="Use a Link when it goes to another page, site or file."
          dont="Do not use a Link for an action on the same page, like saving. Use a Button."
          doSample={<Link href="#" inline>View the invoice</Link>}
          dontSample={<Link href="#" inline>Save changes</Link>}
        />
        <p>
          The reverse is also wrong: a {c('Button')} that only goes to another page should be a Link. Screen reader users
          expect a link to navigate and a button to act, and they move through the two lists differently.
        </p>
        <DoDont
          do="Use a Button for the action."
          dont="Do not style a Link as a button, except for a call to action."
          doSample={<Button>Save changes</Button>}
          dontSample={<Link href="#">Save changes</Link>}
        />
      </DocsSection>

      <DocsSection id="text" title="Link text">
        <p>
          The text says where the link goes, without the words around it. People who use a screen reader often go through a
          list of the links of the page, so the text has to work alone.
        </p>
        <DoDont
          do="Name the destination: “Read the pricing guide”."
          dont="Do not use “click here” or “read more”."
          doSample={<Link href="#" inline>Read the pricing guide</Link>}
          dontSample={<Link href="#" inline>Click here</Link>}
        />
      </DocsSection>

      <DocsSection id="in-text" title="Links in a text">
        <p>
          Inside a sentence, use {c('inline')}. The underline is what makes it a link for people who cannot tell the colors
          apart. Outside a sentence, like a list of links, the underline is not needed, but the link must still look like one.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
