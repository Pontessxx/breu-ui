import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SelectGuidelinesPage() {
  return (
    <ComponentPage
      name="Select"
      slug="select"
      description="Select is for choosing a single option from a dropdown list of predefined choices"
      status="Ready"
      source="src/components/atoms/Select"
      storybookId="atoms-select"
    >
      <p>
        Use a Select to choose one option from a list that people already know. To type a value, use a TextField. To type
        and pick from suggestions, use an Autocomplete. To run an action, use an ActionMenu.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Label.</b> Required. It names the set of options and says how they relate.
          </li>
          <li>
            <b>Required indicator.</b> An asterisk, when a choice is required.
          </li>
          <li>
            <b>Input.</b> The button that shows the chosen value and opens the list.
          </li>
          <li>
            <b>Caption.</b> Optional. Context about the options. Keep it short, or leave it out when it repeats the label.
          </li>
          <li>
            <b>Validation message.</b> Optional. One message that says why the value is invalid and how to fix it.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="how-many" title="How many options">
          <p>
            Use a Select for longer lists. With six options or fewer, and room on the page, consider a group of Radios: all
            the options are visible and the choice takes one click.
          </p>
        </DocsSubsection>
        <DocsSubsection id="default" title="Default option">
          <p>
            Start with an option chosen when there is a sensible default. Use the {c('placeholder')} only when there is none,
            and show an error if the person sends the form without choosing.
          </p>
        </DocsSubsection>
        <DocsSubsection id="order" title="Order">
          <p>
            Order the options in a way that makes sense, like the most used first, or by time. When there is no logic,
            use alphabetical order. Do not start an option with an emoji: it breaks typing a letter to jump.
          </p>
        </DocsSubsection>
        <DocsSubsection id="groups" title="Groups">
          <p>
            Group options with {c('Select.OptGroup')} when the list is long and has natural sections. A group is a title, not
            something people can choose.
          </p>
        </DocsSubsection>
        <DocsSubsection id="disabled-options" title="Disabled options">
          <p>
            Show an option as disabled when it exists but is not available now, and say why. Remove it when it never applies.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="interactions" title="Interactions">
        <p>
          The list is the Breu dropdown, the same one of the ActionMenu and the Autocomplete, not the one of the browser.
          Click or press Enter, Space or ↓ to open it. Choosing an option closes it and returns the focus to the Select. The
          keys are on the Accessibility page.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
