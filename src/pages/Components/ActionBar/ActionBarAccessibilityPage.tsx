import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ActionBarAccessibilityPage() {
  return (
    <ComponentPage
      name="ActionBar"
      slug="actionbar"
      description="ActionBar is a horizontal row of icon buttons with optional dividers and an overflow menu"
      status="Experimental"
      source="src/components/molecules/ActionBar"
      storybookId="molecules-actionbar"
    >
      <DocsSection id="role" title="Role">
        <p>
          The bar has the role {c('toolbar')} and needs an {c('aria-label')} that says what it is for. A toolbar has one tab
          stop: Tab enters it, the arrow keys move between the buttons, and the next Tab leaves it.
        </p>
      </DocsSection>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>Every button has an accessible name, from the {c('aria-label')} of an icon button, or from the text of a button. An icon is hidden from screen readers.</li>
          <li>A disabled item has {c('aria-disabled')}. It stays focusable, so people can still reach it.</li>
          <li>The overflow button has {c('aria-haspopup="menu"')} and {c('aria-expanded')}, and opens a list with the role {c('menu')}.</li>
          <li>Dividers are separators and are hidden from the tab order.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus into the bar, to the last focused button or to the first. The next Tab leaves the bar.'],
            [c('→'), 'Next button. From the last, goes to the first.'],
            [c('←'), 'Previous button. From the first, goes to the last.'],
            [c('Home'), 'First button.'],
            [c('End'), 'Last button, or the overflow button.'],
            [c('Enter / Space'), 'Activates the button.'],
          ]}
        />
        <p>In the overflow menu:</p>
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('↓ / ↑'), 'On the overflow button, opens the menu on the first or the last item. In the menu, moves between items.'],
            [c('Home / End'), 'First or last item.'],
            [c('Enter / Space'), 'Runs the action and closes the menu. Focus goes back to the overflow button.'],
            [c('Esc'), 'Closes the menu and returns focus to the overflow button.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="when-not-to-use-toolbar" title="When not to use a toolbar">
        <p>
          The arrow keys, Home and End are taken by the bar. If the bar sits inside a list or a grid that uses the same keys,
          the two fight each other. In that case, use plain buttons instead of the ActionBar.
        </p>
      </DocsSection>

      <DocsSection id="target-size" title="Target size">
        <p>
          The {c('sm')} button is 1.5rem (24px) tall, the minimum of WCAG 2.2 level AA. On small screens the buttons grow to
          2.75rem, as the Button does. Medium buttons are 0.25rem apart.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
