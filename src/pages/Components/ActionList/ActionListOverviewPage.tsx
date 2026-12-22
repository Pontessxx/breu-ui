import { Copy, Pencil, Trash2 } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { ActionList } from './components/molecules/ActionList/ActionList.tsx'"
const ICONS = "import { Copy, Pencil, Trash2 } from 'lucide-react'"
const box = { width: '100%', maxWidth: '16rem' } as const

export function ActionListOverviewPage() {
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
        ActionList is the list that other components put inside a floating surface: the items of an {c('ActionMenu')} and
        the {c('…')} menus of the {c('ActionBar')}, the {c('Breadcrumbs')} and the {c('UnderlineTabs')}. On its own it is a
        column of buttons. Each item can have an icon, a description and a shortcut, and the items can be grouped and
        separated.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Each {c('ActionList.Item')} is a button. {c('onSelect')} runs when it is chosen, by the mouse or the keyboard.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultActionList"
            code={`<ActionList>
  <ActionList.Item onSelect={() => {}}>Rename account</ActionList.Item>
  <ActionList.Item onSelect={() => {}}>Change currency</ActionList.Item>
  <ActionList.Item onSelect={() => {}}>Export statement</ActionList.Item>
</ActionList>`}
          >
            <div style={box}>
              <ActionList>
                <ActionList.Item onSelect={() => {}}>Rename account</ActionList.Item>
                <ActionList.Item onSelect={() => {}}>Change currency</ActionList.Item>
                <ActionList.Item onSelect={() => {}}>Export statement</ActionList.Item>
              </ActionList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="visuals" title="Icons, shortcuts and descriptions">
          <p>
            {c('LeadingVisual')} goes before the text, {c('TrailingVisual')} at the end of the row, and {c('Description')}
            {' '}explains the item. Both visuals are decoration and are hidden from screen readers, so the text has to carry the
            meaning. A shortcut in {c('TrailingVisual')} is only a hint: the component does not listen to the keys.
          </p>
          <CodeExample
            imports={[ICONS, IMPORT]}
            name="ActionListWithVisuals"
            code={`<ActionList>
  <ActionList.Item>
    <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
    Edit
    <ActionList.TrailingVisual>⌘E</ActionList.TrailingVisual>
  </ActionList.Item>
  <ActionList.Item>
    <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
    Duplicate
    <ActionList.Description>Keeps the category</ActionList.Description>
  </ActionList.Item>
</ActionList>`}
          >
            <div style={box}>
              <ActionList>
                <ActionList.Item>
                  <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
                  Edit
                  <ActionList.TrailingVisual>⌘E</ActionList.TrailingVisual>
                </ActionList.Item>
                <ActionList.Item>
                  <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
                  Duplicate
                  <ActionList.Description>Keeps the category</ActionList.Description>
                </ActionList.Item>
              </ActionList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="block-description" title="Block description and dividers">
          <p>
            {c('Description variant="block"')} puts the explanation on a line below the text. With {c('showDividers')}, a line
            separates the items, which helps when every item has two lines.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="BlockDescriptions"
            code={`<ActionList showDividers>
  <ActionList.Item>
    Checking
    <ActionList.Description variant="block">Available today</ActionList.Description>
  </ActionList.Item>
  <ActionList.Item>
    Savings
    <ActionList.Description variant="block">Available in 2 business days</ActionList.Description>
  </ActionList.Item>
</ActionList>`}
          >
            <div style={box}>
              <ActionList showDividers>
                <ActionList.Item>
                  Checking
                  <ActionList.Description variant="block">Available today</ActionList.Description>
                </ActionList.Item>
                <ActionList.Item>
                  Savings
                  <ActionList.Description variant="block">Available in 2 business days</ActionList.Description>
                </ActionList.Item>
              </ActionList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="groups" title="Groups and divider">
          <p>
            {c('Group')} holds a set of items, and {c('GroupHeading')} is its title: the group is named by it for assistive
            technology. {c('Divider')} is a line between two sets that do not need a title.
          </p>
          <CodeExample
            imports={[ICONS, IMPORT]}
            name="GroupedActionList"
            code={`<ActionList>
  <ActionList.Group>
    <ActionList.GroupHeading>Statement</ActionList.GroupHeading>
    <ActionList.Item>Download PDF</ActionList.Item>
    <ActionList.Item>Download CSV</ActionList.Item>
  </ActionList.Group>
  <ActionList.Divider />
  <ActionList.Item variant="danger">
    <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
    Close account
  </ActionList.Item>
</ActionList>`}
          >
            <div style={box}>
              <ActionList>
                <ActionList.Group>
                  <ActionList.GroupHeading>Statement</ActionList.GroupHeading>
                  <ActionList.Item>Download PDF</ActionList.Item>
                  <ActionList.Item>Download CSV</ActionList.Item>
                </ActionList.Group>
                <ActionList.Divider />
                <ActionList.Item variant="danger">
                  <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
                  Close account
                </ActionList.Item>
              </ActionList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="danger" title="Danger">
          <p>
            {c('variant="danger"')} turns an item red. Use it for an action that destroys data, and put it last, away from the
            safe ones.
          </p>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled and unavailable">
          <p>
            {c('disabled')} dims the item and takes its effect away, but it stays focusable, so people who use the keyboard
            can find it. {c('inactiveText')} does the same and also says why, in a line below the text, like “Unavailable
            during maintenance”. The reason is read by screen readers.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="UnavailableActionList"
            code={`<ActionList>
  <ActionList.Item>Transfer money</ActionList.Item>
  <ActionList.Item disabled>Pay a bill</ActionList.Item>
  <ActionList.Item inactiveText="Unavailable during maintenance">Schedule a payment</ActionList.Item>
</ActionList>`}
          >
            <div style={box}>
              <ActionList>
                <ActionList.Item>Transfer money</ActionList.Item>
                <ActionList.Item disabled>Pay a bill</ActionList.Item>
                <ActionList.Item inactiveText="Unavailable during maintenance">Schedule a payment</ActionList.Item>
              </ActionList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="selection" title="Choices">
          <p>
            {c('selectionVariant')} turns the items into choices: {c('single')} for one at a time and {c('multiple')} for
            several. Mark the chosen ones with {c('selected')}, and the item shows a check. The state is also said to
            assistive technology, but only when the list has a {c('role')}: {c('menu')} inside an {c('ActionMenu')}, or{' '}
            {c('listbox')} inside a container of your own that manages focus. The {c('ActionMenu')} also moves focus between
            the items. See its page for working examples.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="actionlist-props" title="ActionList">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The Item, Group and Divider elements.'],
              [c('role'), c("'menu' | 'listbox'"), '–', 'Set by the container that holds the list, and only if it manages focus. It sets the roles of the items.'],
              [c('selectionVariant'), c("'single' | 'multiple'"), '–', 'One choice at a time, or several. Mark the chosen items with selected.'],
              [c('showDividers'), c('boolean'), c('false'), 'A line between the items.'],
            ]}
          />
          <p>The other attributes of a {c('<ul>')}, like {c('aria-label')} or {c('className')}, go to the list.</p>
        </DocsSubsection>
        <DocsSubsection id="item-props" title="ActionList.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The text, with the visuals and the description, if any.'],
              [c('variant'), c("'default' | 'danger'"), c("'default'"), 'Danger is for an action that destroys data.'],
              [c('selected'), c('boolean'), c('false'), 'Checked. Only applies in a list with selectionVariant.'],
              [c('disabled'), c('boolean'), c('false'), 'Dimmed and with no effect, but still focusable.'],
              [c('inactiveText'), c('string'), '–', 'Like disabled, and says why, below the text.'],
              [c('onSelect'), c('(event) => void'), '–', 'Runs when it is chosen. event.preventDefault() keeps an ActionMenu open.'],
              [c('ref'), c('Ref<HTMLButtonElement>'), '–', 'A ref to the button.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="parts-props" title="Other parts">
          <DocsTable
            columns={['Part', 'Props', 'Description']}
            rows={[
              [c('ActionList.LeadingVisual'), c('children'), 'An icon before the text. Decorative.'],
              [c('ActionList.TrailingVisual'), c('children'), 'An icon or a shortcut at the end of the row. Decorative.'],
              [c('ActionList.Description'), `${'variant'}: inline | block`, 'A short explanation, next to the text or on a line below.'],
              [c('ActionList.Group'), c('children'), 'A set of items, named by its GroupHeading.'],
              [c('ActionList.GroupHeading'), c('children'), 'The title of the group.'],
              [c('ActionList.Divider'), '–', 'A line between two sets of items.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
