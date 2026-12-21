import { ChevronRight, Copy, EllipsisVertical, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../../components/molecules/ActionMenu/ActionMenu.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const ACTION_MENU = "import { ActionMenu } from './components/molecules/ActionMenu/ActionMenu.tsx'"
const ACTION_LIST = "import { ActionList } from './components/molecules/ActionList/ActionList.tsx'"
const ICONS = "import { Copy, Pencil, Trash2 } from 'lucide-react'"

const FRUITS = ['Apple', 'Banana', 'Cherry']

/** Escolha única: o rótulo do botão mostra a escolha, então ele precisa de um nome fixo ao lado. */
function SingleSelectExample() {
  const [fruit, setFruit] = useState('Banana')
  return (
    <div style={{ minHeight: '10rem' }}>
      <ActionMenu>
        <ActionMenu.Button>{`Fruit: ${fruit}`}</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList selectionVariant="single">
            {FRUITS.map((name) => (
              <ActionList.Item key={name} selected={fruit === name} onSelect={() => setFruit(name)}>
                {name}
              </ActionList.Item>
            ))}
          </ActionList>
        </ActionMenu.Overlay>
      </ActionMenu>
    </div>
  )
}

function MultiSelectExample() {
  const [picked, setPicked] = useState(new Set(['Apple', 'Cherry']))
  const toggle = (name: string) =>
    setPicked((current) => {
      const next = new Set(current)
      if (!next.delete(name)) next.add(name)
      return next
    })
  return (
    <div style={{ minHeight: '10rem' }}>
      <ActionMenu>
        <ActionMenu.Button>{`Fruits (${picked.size})`}</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList selectionVariant="multiple">
            {FRUITS.map((name) => (
              <ActionList.Item key={name} selected={picked.has(name)} onSelect={() => toggle(name)}>
                {name}
              </ActionList.Item>
            ))}
          </ActionList>
        </ActionMenu.Overlay>
      </ActionMenu>
    </div>
  )
}

export function ActionMenuOverviewPage() {
  return (
    <ComponentPage
      name="ActionMenu"
      slug="actionmenu"
      description="ActionMenu is a button that opens a list of actions"
      status="Experimental"
      source="src/components/molecules/ActionMenu"
      storybookId="molecules-actionmenu"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Compose the menu from three parts: {c('ActionMenu.Button')} opens it, {c('ActionMenu.Overlay')} holds the list, and
            each action is an {c('ActionList.Item')}. An item runs its {c('onSelect')} and closes the menu.
          </p>
          <CodeExample
            imports={[ACTION_MENU, ACTION_LIST]}
            name="DefaultActionMenu"
            code={`<ActionMenu>
  <ActionMenu.Button>Actions</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList.Item onSelect={rename}>Rename</ActionList.Item>
    <ActionList.Item onSelect={archive}>Archive</ActionList.Item>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '9rem' }}>
              <ActionMenu>
                <ActionMenu.Button>Actions</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList.Item>Rename</ActionList.Item>
                  <ActionList.Item>Archive</ActionList.Item>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="visuals-groups-danger" title="Icons, groups and destructive items">
          <p>
            {c('ActionList.LeadingVisual')} puts an icon before the text. {c('ActionList.Group')} with a{' '}
            {c('ActionList.GroupHeading')} gives a set of items a title, and {c('ActionList.Divider')} draws a line. An item
            with {c('variant="danger"')} is red and goes last.
          </p>
          <CodeExample
            imports={[ICONS, ACTION_MENU, ACTION_LIST]}
            name="ActionMenuWithVisuals"
            code={`<ActionMenu>
  <ActionMenu.Button>Actions</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList.Group>
      <ActionList.GroupHeading>Job</ActionList.GroupHeading>
      <ActionList.Item>
        <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
        Edit
      </ActionList.Item>
      <ActionList.Item>
        <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
        Duplicate
      </ActionList.Item>
    </ActionList.Group>
    <ActionList.Divider />
    <ActionList.Item variant="danger">
      <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
      Delete
    </ActionList.Item>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '15rem' }}>
              <ActionMenu>
                <ActionMenu.Button>Actions</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList.Group>
                    <ActionList.GroupHeading>Job</ActionList.GroupHeading>
                    <ActionList.Item>
                      <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
                      Edit
                    </ActionList.Item>
                    <ActionList.Item>
                      <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
                      Duplicate
                    </ActionList.Item>
                  </ActionList.Group>
                  <ActionList.Divider />
                  <ActionList.Item variant="danger">
                    <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
                    Delete
                  </ActionList.Item>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled-and-inactive" title="Disabled and inactive items">
          <p>
            Both stay focusable and ignore {c('onSelect')}. {c('disabled')} only dims the item. {c('inactiveText')} also says
            why, in a line under the text, like “Unavailable due to an outage”.
          </p>
          <CodeExample
            imports={[ACTION_MENU, ACTION_LIST]}
            name="ActionMenuWithInactiveItem"
            code={`<ActionMenu>
  <ActionMenu.Button>Actions</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList.Item>Edit</ActionList.Item>
    <ActionList.Item disabled>Duplicate</ActionList.Item>
    <ActionList.Item inactiveText="Unavailable due to an outage">Export</ActionList.Item>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '13rem' }}>
              <ActionMenu>
                <ActionMenu.Button>Actions</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList.Item>Edit</ActionList.Item>
                  <ActionList.Item disabled>Duplicate</ActionList.Item>
                  <ActionList.Item inactiveText="Unavailable due to an outage">Export</ActionList.Item>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="single-select" title="Single select">
          <p>
            Wrap the items in an {c('ActionList')} with {c('selectionVariant="single"')} and mark the chosen one with{' '}
            {c('selected')}. The items become radio items, a check shows the choice and the menu closes on select. Show the
            choice in the button text, so people see it without opening the menu.
          </p>
          <CodeExample
            imports={[ACTION_MENU, ACTION_LIST, "import { useState } from 'react'"]}
            name="SingleSelectActionMenu"
            setup={`const fruits = ['Apple', 'Banana', 'Cherry']
const [fruit, setFruit] = useState('Banana')`}
            code={`<ActionMenu>
  <ActionMenu.Button>{\`Fruit: \${fruit}\`}</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList selectionVariant="single">
      {fruits.map((name) => (
        <ActionList.Item key={name} selected={fruit === name} onSelect={() => setFruit(name)}>
          {name}
        </ActionList.Item>
      ))}
    </ActionList>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <SingleSelectExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="multi-select" title="Multi select">
          <p>
            With {c('selectionVariant="multiple"')}, the items become checkbox items. Choosing one toggles it and the menu stays
            open, so people can pick several.
          </p>
          <CodeExample
            imports={[ACTION_MENU, ACTION_LIST, "import { useState } from 'react'"]}
            name="MultiSelectActionMenu"
            setup={`const fruits = ['Apple', 'Banana', 'Cherry']
const [picked, setPicked] = useState(new Set(['Apple', 'Cherry']))
const toggle = (name: string) =>
  setPicked((current) => {
    const next = new Set(current)
    if (!next.delete(name)) next.add(name)
    return next
  })`}
            code={`<ActionMenu>
  <ActionMenu.Button>{\`Fruits (\${picked.size})\`}</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList selectionVariant="multiple">
      {fruits.map((name) => (
        <ActionList.Item key={name} selected={picked.has(name)} onSelect={() => toggle(name)}>
          {name}
        </ActionList.Item>
      ))}
    </ActionList>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <MultiSelectExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-dividers" title="With dividers">
          <p>
            {c('showDividers')} draws a line between every item. It works well when each item has a block description, which
            sits on its own line under the text.
          </p>
          <CodeExample
            imports={[ACTION_MENU, ACTION_LIST]}
            name="ActionMenuWithDividers"
            code={`<ActionMenu>
  <ActionMenu.Button>Open menu</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList showDividers>
      <ActionList.Item>
        Item one
        <ActionList.Description variant="block">Description for the first item</ActionList.Description>
      </ActionList.Item>
      <ActionList.Item>
        Item two
        <ActionList.Description variant="block">Description for the second item</ActionList.Description>
      </ActionList.Item>
      <ActionList.Item>
        Item three
        <ActionList.Description variant="block">Description for the third item</ActionList.Description>
      </ActionList.Item>
    </ActionList>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '17rem' }}>
              <ActionMenu>
                <ActionMenu.Button>Open menu</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList showDividers>
                    <ActionList.Item>
                      Item one
                      <ActionList.Description variant="block">Description for the first item</ActionList.Description>
                    </ActionList.Item>
                    <ActionList.Item>
                      Item two
                      <ActionList.Description variant="block">Description for the second item</ActionList.Description>
                    </ActionList.Item>
                    <ActionList.Item>
                      Item three
                      <ActionList.Description variant="block">Description for the third item</ActionList.Description>
                    </ActionList.Item>
                  </ActionList>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-submenus" title="With submenus">
          <p>
            Put an {c('ActionMenu')} inside the menu and use an {c('ActionList.Item')} as its {c('ActionMenu.Anchor')}. The
            second list opens beside the item. Click it or press → to open it, and ← or Esc to close it. Keep it to one level.
          </p>
          <CodeExample
            imports={["import { ChevronRight } from 'lucide-react'", ACTION_MENU, ACTION_LIST]}
            name="ActionMenuWithSubmenu"
            code={`<ActionMenu>
  <ActionMenu.Button>Open menu</ActionMenu.Button>
  <ActionMenu.Overlay>
    <ActionList.Item>Item one</ActionList.Item>
    <ActionList.Item>Item two</ActionList.Item>
    <ActionMenu>
      <ActionMenu.Anchor>
        <ActionList.Item>
          Item with submenus
          <ActionList.TrailingVisual><ChevronRight /></ActionList.TrailingVisual>
        </ActionList.Item>
      </ActionMenu.Anchor>
      <ActionMenu.Overlay>
        <ActionList.Item>Submenu item 1</ActionList.Item>
        <ActionList.Item>Submenu item 2</ActionList.Item>
      </ActionMenu.Overlay>
    </ActionMenu>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '13rem' }}>
              <ActionMenu>
                <ActionMenu.Button>Open menu</ActionMenu.Button>
                <ActionMenu.Overlay>
                  <ActionList.Item>Item one</ActionList.Item>
                  <ActionList.Item>Item two</ActionList.Item>
                  <ActionMenu>
                    <ActionMenu.Anchor>
                      <ActionList.Item>
                        Item with submenus
                        <ActionList.TrailingVisual><ChevronRight /></ActionList.TrailingVisual>
                      </ActionList.Item>
                    </ActionMenu.Anchor>
                    <ActionMenu.Overlay>
                      <ActionList.Item>Submenu item 1</ActionList.Item>
                      <ActionList.Item>Submenu item 2</ActionList.Item>
                    </ActionMenu.Overlay>
                  </ActionMenu>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="custom-anchor" title="Another anchor">
          <p>
            {c('ActionMenu.Button')} is a Button with an arrow. To open the menu from another button, wrap it in{' '}
            {c('ActionMenu.Anchor')}. {c('align="end"')} lines the list up with the right edge.
          </p>
          <CodeExample
            imports={["import { EllipsisVertical } from 'lucide-react'", ACTION_MENU, ACTION_LIST, "import { IconButton } from './components/atoms/IconButton/IconButton.tsx'"]}
            name="ActionMenuWithIconButton"
            code={`<ActionMenu>
  <ActionMenu.Anchor>
    <IconButton icon={EllipsisVertical} aria-label="More actions" variant="ghost" />
  </ActionMenu.Anchor>
  <ActionMenu.Overlay align="start">
    <ActionList.Item>Edit</ActionList.Item>
    <ActionList.Item>Duplicate</ActionList.Item>
  </ActionMenu.Overlay>
</ActionMenu>`}
          >
            <div style={{ minHeight: '9rem' }}>
              <ActionMenu>
                <ActionMenu.Anchor>
                  <IconButton icon={EllipsisVertical} aria-label="More actions" variant="ghost" />
                </ActionMenu.Anchor>
                <ActionMenu.Overlay align="start">
                  <ActionList.Item>Edit</ActionList.Item>
                  <ActionList.Item>Duplicate</ActionList.Item>
                </ActionMenu.Overlay>
              </ActionMenu>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="actionmenu" title="ActionMenu">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'ActionMenu.Button (or ActionMenu.Anchor) and ActionMenu.Overlay.'],
              [c('open'), c('boolean'), '–', 'Controls the menu from outside. Use it with onOpenChange.'],
              [c('onOpenChange'), c('(open: boolean) => void'), '–', 'Called when the menu opens or closes.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionmenu-button" title="ActionMenu.Button">
          <p>Takes the props of a Button, like {c('variant')} and {c('size')}. {c('children')} is the label.</p>
        </DocsSubsection>
        <DocsSubsection id="actionmenu-anchor" title="ActionMenu.Anchor">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[[c('children'), c('ReactElement'), 'Required', 'One button. It gets the menu name, state and keys.']]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionmenu-overlay" title="ActionMenu.Overlay">
          <p>
            The list is drawn at the end of the page, next to its button, so a container that scrolls, such as a table or a
            dialog body, does not cut it. It opens above the button when there is no room below. A submenu opens beside its
            item.
          </p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'ActionList.Item, ActionList.Group and ActionList.Divider.'],
              [c('align'), c("'start' | 'end'"), c("'start'"), 'Which edge of the button the list lines up with.'],
              [c('aria-label'), c('string'), '–', 'Names the list when the button text is not enough.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="actionlist" title="ActionList">
          <p>Use it inside the overlay when you need one of these. Without it, the overlay makes a plain list.</p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('selectionVariant'), c("'single' | 'multiple'"), '–', 'Radio items or checkbox items, with a check on the chosen ones.'],
              [c('showDividers'), c('boolean'), c('false'), 'A line between every item.'],
            ]}
          />
          <p>
            {c('ActionList.Description')} takes {c('variant')}, {c("'inline' | 'block'")}, {c("'inline'")} by default. Block puts it on its own line.
          </p>
        </DocsSubsection>
        <DocsSubsection id="actionlist-item" title="ActionList.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('ReactNode'), 'Required', 'The text, with optional LeadingVisual, Description and TrailingVisual.'],
              [c('variant'), c("'default' | 'danger'"), c("'default'"), 'Danger is red. For an action that destroys data.'],
              [c('disabled'), c('boolean'), c('false'), 'Dims the item and ignores it. It stays focusable.'],
              [c('inactiveText'), c('string'), '–', 'Makes the item inactive and says why, under the text.'],
              [c('selected'), c('boolean'), c('false'), 'Marks the item. Only in a list with selectionVariant.'],
              [c('onSelect'), c('(event) => void'), '–', 'Runs when the item is chosen. event.preventDefault() keeps the menu open.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
