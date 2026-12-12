import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function IconButtonAccessibilityPage() {
  return (
    <ComponentPage
      name="IconButton"
      slug="iconbutton"
      description="IconButton is used for buttons that show an icon in place of a text label"
      status="Ready"
      source="src/components/atoms/IconButton"
      storybookId="atoms-iconbutton"
    >
      <p>
        An icon has no text, so the name has to come from somewhere else. The button needs an accessible name that describes
        the action, and an icon that people recognize as that action. People who use voice control say the name to press the
        button, so the icon and the name should match.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The button is a native {c('<button>')}. Keyboard, focus and screen reader behavior come from the browser.</li>
          <li>The icon is hidden from screen readers. The {c('aria-label')} is the accessible name, and it is required.</li>
          <li>The {c('aria-label')} is also the tooltip, shown by the browser on hover.</li>
          <li>
            With {c('loading')}, the button gets {c('aria-busy="true"')}, shows a spinner named with the label, ignores clicks
            and stays focusable.
          </li>
          <li>With {c('inactive')}, the button looks disabled but stays focusable and takes clicks.</li>
          <li>With {c('disabled')}, the button is a native disabled button and leaves the tab order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the button. The focus ring is teal and always visible.'],
            [c('Enter'), 'Activates the button.'],
            [c('Space'), 'Activates the button.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Accessible name.</b> Give a descriptive {c('aria-label')}: “Delete job”, not “Trash” or “Button”.
          </li>
          <li>
            <b>Target size.</b> The {c('sm')} button is 1.5rem (24px) square, the minimum of WCAG 2.2 level AA. On small screens
            the sizes {c('sm')}, {c('md')} and {c('lg')} grow to 2.75rem.
          </li>
          <li>
            <b>More than color.</b> The variants differ only in color. Tell two buttons apart with a different icon and a
            different name, not with the variant.
          </li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
