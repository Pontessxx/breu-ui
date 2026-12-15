/**
 * Os componentes do Breu, por grupo. `docs: true` quando já existe página em /components/<slug>.
 * Para documentar o próximo: crie as páginas, marque `docs: true` e acrescente as rotas.
 */
export type ComponentEntry = {
  name: string
  slug: string
  description: string
  status: 'Ready' | 'Experimental'
  docs: boolean
}

export type ComponentGroup = { title: string; items: ComponentEntry[] }

const entry = (name: string, description: string, status: ComponentEntry['status'] = 'Ready', docs = false): ComponentEntry => ({
  name,
  slug: name.toLowerCase(),
  description,
  status,
  docs,
})

export const componentGroups: ComponentGroup[] = [
  {
    title: 'Actions',
    items: [
      entry('ActionBar', 'A horizontal row of icon buttons with optional dividers and an overflow menu.', 'Experimental', true),
      entry('ActionMenu', 'A button that opens a list of actions.', 'Experimental', true),
      entry('Button', 'Starts an action on a page or in a form.', 'Ready', true),
      entry('IconButton', 'A button that shows an icon in place of a text label.', 'Ready', true),
      entry('SegmentedControl', 'Chooses one option among a few, like a period or a view.', 'Ready', true),
    ],
  },
  {
    title: 'Form controls',
    items: [
      entry('Autocomplete', 'Filters a list as you type, and can add a new value.', 'Experimental', true),
      entry('Checkbox', 'Chooses several options from a short list.', 'Ready', true),
      entry('FormControl', 'Wraps a field with a label, a caption and a message.', 'Ready', true),
      entry('Radio', 'Chooses one option from a short list.', 'Ready', true),
      entry('Select', 'Chooses one option from a list, with the Breu dropdown.', 'Ready', true),
      entry('Textarea', 'Text with several lines.', 'Ready', true),
      entry('TextInput', 'One line of text, in four sizes.', 'Ready', true),
      entry('TextInputWithTokens', 'A text input for a value that is a list.', 'Experimental', true),
      entry('ToggleSwitch', 'Turns something on or off, with an immediate effect.', 'Ready', true),
    ],
  },
  {
    title: 'Navigation',
    items: [
      entry('Breadcrumbs', 'Shows where the page is in the site.'),
      entry('MenuList', 'A list of options, static or selectable.'),
      entry('NavGroup', 'A group of side-menu links that opens and closes.'),
      entry('NavItem', 'A link in a side menu, with an optional icon.'),
      entry('Pagination', 'Moves between pages of a list.'),
      entry('Tabs', 'Switches between views of the same content.'),
    ],
  },
  {
    title: 'Feedback',
    items: [
      entry('Callout', 'An alert in four states: info, success, warning and danger.'),
      entry('InlineMessage', 'A short message next to a field or an action.'),
      entry('ProgressBar', 'Shows known progress.', 'Experimental'),
      entry('Skeleton', 'The shape of content that is loading.', 'Experimental'),
      entry('Token', 'A removable pill that shows a chosen value.', 'Experimental'),
      entry('Spinner', 'Shows that something is loading, with no known end.', 'Experimental'),
      entry('Toast', 'A quick confirmation, with an optional undo.'),
    ],
  },
  {
    title: 'Data display',
    items: [entry('Card', 'A block that links to another page.')],
  },
]

/** Componentes que já têm página, em ordem alfabética: é o que aparece no menu. */
export const documentedComponents = componentGroups
  .flatMap((group) => group.items)
  .filter((item) => item.docs)
  .sort((a, b) => a.name.localeCompare(b.name))
