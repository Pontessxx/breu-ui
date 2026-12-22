import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ActionListAccessibilityPage() {
  return (
    <ComponentPage
      name="ActionList"
      slug="actionlist"
      description="ActionList is a list of actions or choices, with icons, descriptions and groups"
      status="Ready"
      source="src/components/molecules/ActionList"
      storybookId="molecules-actionlist"
    >
      <p>
        What ActionList says to assistive technology depends on where it is. On its own it is a list of buttons. Inside an{' '}
        {c('ActionMenu')}, the container gives the list its {c('role')}, and the items follow.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>Each item is a real {c('<button>')}, so it works with Enter and Space and has a visible focus ring.</li>
          <li>With {c('role="menu"')}, the items are {c('menuitem')}. With {c('selectionVariant')}, {c('menuitemradio')} or {c('menuitemcheckbox')}, with {c('aria-checked')}.</li>
          <li>With {c('role="listbox"')}, the items are {c('option')}, with {c('aria-selected')} when there is a selection. Only use it in a container that manages focus.</li>
          <li>A {c('Group')} is a {c('group')} named by its {c('GroupHeading')}.</li>
          <li>A {c('Divider')} is a {c('separator')} in a menu. In the other lists it is decoration and is hidden.</li>
          <li>The icons and the shortcut are decoration, and hidden from assistive technology.</li>
          <li>{c('disabled')} and {c('inactiveText')} set {c('aria-disabled')} and keep the item focusable. The reason is linked with {c('aria-describedby')}.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Name the list</b> with {c('aria-label')} when it is on its own and no heading names it.</li>
          <li><b>Do not set {c('role')} by hand</b> unless the container manages focus between the items. The menu and listbox roles promise arrow-key navigation, which the container provides and the list alone does not.</li>
          <li><b>Do not carry the meaning in an icon.</b> The text has to say it.</li>
          <li><b>Say why an item is unavailable</b> with {c('inactiveText')}, so the reason is read too.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <p>On its own, the items are buttons, so each one is a tab stop. Inside the containers:</p>
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'On a plain list, moves to the next item. Inside a menu, leaves it.'],
            ['Arrow Down, Arrow Up', 'Inside a menu or a listbox, moves between the items. Handled by the container.'],
            ['Enter, Space', 'Chooses the focused item.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Each item is reached and chosen with the keyboard, and its name is the text people see.</li>
          <li>In a menu, a checked item says “checked”, and a chosen option says “selected”.</li>
          <li>A group is announced with its title.</li>
          <li>An unavailable item is reached, and its reason is read.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
