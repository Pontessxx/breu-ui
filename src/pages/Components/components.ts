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
      entry('CheckboxGroup', 'Renders a set of checkboxes with one label.', 'Experimental', true),
      entry('DateRangePicker', 'Chooses a period, with a calendar and shortcuts.', 'Experimental', true),
      entry('FormControl', 'Wraps a field with a label, a caption and a message.', 'Ready', true),
      entry('Radio', 'Chooses one option from a short list.', 'Ready', true),
      entry('RadioGroup', 'Renders a short list of options where only one is chosen.', 'Experimental', true),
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
      entry('Breadcrumbs', 'Shows where the page is in the site.', 'Experimental', true),
      entry('Link', 'Takes people to another page, site or file.', 'Experimental', true),
      entry('NavList', 'A vertical list of navigation links, with groups and nested items.', 'Experimental', true),
      entry('Pagination', 'Moves between pages of a list.', 'Experimental', true),
      entry('UnderlineNav', 'Links to related views, shown side by side.', 'Experimental', true),
      entry('UnderlinePanels', 'Tabs that switch the content of the same page.', 'Experimental', true),
    ],
  },
  {
    title: 'Overlays',
    items: [
      entry('AnchoredOverlay', 'Opens a floating surface next to an element, and keeps it there.', 'Experimental', true),
      entry('ConfirmationDialog', 'Asks people to confirm or cancel an important or destructive action.', 'Experimental', true),
      entry('Dialog', 'A surface that takes over the page, for a task or a decision.', 'Experimental', true),
      entry('Overlay', 'The base of floating surfaces: Esc, click outside and focus.', 'Experimental', true),
      entry('Popover', 'Calls attention to an element, with a caret that points at it.', 'Experimental', true),
      entry('Tooltip', 'Adds context to a control on hover and on keyboard focus.', 'Experimental', true),
    ],
  },
  {
    title: 'Avatars and labels',
    items: [
      entry('Avatar', 'The picture of a person or an organization.', 'Experimental', true),
      entry('AvatarStack', 'Several avatars in little space.', 'Experimental', true),
      entry('CounterLabel', 'A count beside a navigation item or a button.', 'Experimental', true),
      entry('Label', 'A category or a status.', 'Experimental', true),
      entry('NotificationBadge', 'A count or a dot on the corner of something, to say there is news.', 'Experimental', true),
      entry('LabelGroup', 'Related labels, hiding what does not fit.', 'Experimental', true),
      entry('Token', 'A compact representation of an object, like a label or a chosen value.', 'Experimental', true),
    ],
  },
  {
    title: 'Feedback',
    items: [
      entry('Banner', 'A highlighted message about the page or a section.', 'Experimental', true),
      entry('Blankslate', 'An empty state: why there is nothing and what to do.', 'Experimental', true),
      entry('InlineMessage', 'A short message next to a field or an action.', 'Experimental', true),
      entry('ProgressBar', 'Shows how complete something is, or the parts of a whole.', 'Experimental', true),
      entry('SkeletonAvatar', 'A placeholder for a loading avatar.', 'Experimental', true),
      entry('SkeletonBox', 'A placeholder for a loading image or block.', 'Experimental', true),
      entry('SkeletonText', 'A placeholder for loading text.', 'Experimental', true),
      entry('Spinner', 'Shows that something is loading, with no known end.', 'Experimental', true),
      entry('Toast', 'A quick confirmation, with an optional undo.', 'Experimental', true),
    ],
  },
  {
    title: 'Layout',
    items: [
      entry('AppShell', 'The frame of an app: header, navigation and content.', 'Experimental', true),
      entry('Container', 'The width and side margins of a page.', 'Experimental', true),
      entry('PageHeader', 'The top of a page: title, context and actions.', 'Experimental', true),
      entry('SplitPageLayout', 'A side pane next to the content of a page.', 'Experimental', true),
      entry('Stack', 'Children in a column or a row, evenly spaced.', 'Experimental', true),
    ],
  },
  {
    title: 'Data display',
    items: [
      entry('Card', 'A box that groups the content of one subject.', 'Experimental', true),
      entry('StatCard', 'One number with its context.', 'Experimental', true),
      entry('Table', 'Records in rows and columns, to compare, sort and act on.', 'Experimental', true),
    ],
  },
]

/** Componentes que já têm página, em ordem alfabética: é o que aparece no menu. */
export const documentedComponents = componentGroups
  .flatMap((group) => group.items)
  .filter((item) => item.docs)
  .sort((a, b) => a.name.localeCompare(b.name))
