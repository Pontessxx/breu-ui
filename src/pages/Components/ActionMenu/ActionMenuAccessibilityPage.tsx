import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ActionMenuAccessibilityPage() {
  return (
    <ComponentPage
      name="ActionMenu"
      slug="actionmenu"
      description="ActionMenu is a button that opens a list of actions"
      status="Experimental"
      source="src/components/molecules/ActionMenu"
      storybookId="molecules-actionmenu"
    >
      <p>
        The ActionMenu follows the menu button pattern. Labels must say what each action does, because icons are decorative
        and screen readers skip them.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The button has {c('aria-haspopup="menu"')}, {c('aria-expanded')} and {c('aria-controls')}.</li>
          <li>The list has the role {c('menu')}, named by the button. Each item has the role {c('menuitem')} ({c('menuitemradio')} or {c('menuitemcheckbox')} in a selection list, with {c('aria-checked')}), and a group has the role {c('group')}, named by its heading.</li>
          <li>Items are not in the tab order. Focus moves between them with the arrow keys.</li>
          <li>A disabled or inactive item has {c('aria-disabled')} and stays focusable. It does not run. {c('inactiveText')} is linked to the item with {c('aria-describedby')}.</li>
          <li>An item that opens a submenu has {c('aria-haspopup')} and {c('aria-expanded')}.</li>
          <li>Clicking outside closes the menu.</li>
        </ul>
      </DocsSection>

      <DocsSection id="focus" title="Focus">
        <p>
          When the menu opens, focus goes to its first item (or the last, when opened with ↑). When it closes with Esc or after
          choosing an item, focus returns to the button. Tab closes the menu and moves on.
        </p>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Enter / Space'), 'On the button, opens the menu. On an item, runs the action and closes the menu.'],
            [c('↓'), 'On the button, opens the menu on the first item. In the menu, next item. From the last, goes to the first.'],
            [c('↑'), 'On the button, opens the menu on the last item. In the menu, previous item. From the first, goes to the last.'],
            [c('Home / End'), 'First or last item.'],
            [c('A letter'), 'Goes to the next item that starts with it. Repeat to cycle.'],
            [c('→'), 'On an item with a submenu, opens it.'],
            [c('←'), 'In a submenu, closes it and returns focus to its item.'],
            [c('Esc'), 'Closes the menu (or the submenu) and returns focus to the button (or its item).'],
            [c('Tab'), 'Closes the menu and moves focus to the next element.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="target-size" title="Target size">
        <p>
          Each item is as tall as a {c('md')} control, 2.5rem (40px), above the 24px minimum of WCAG 2.2 level AA.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
