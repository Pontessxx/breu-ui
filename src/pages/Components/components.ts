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
      entry('ActionList', 'A list of actions or choices, with icons, descriptions and groups.', 'Ready', true),
      entry('ActionBar', 'A horizontal row of icon buttons with optional dividers and an overflow menu.', 'Ready', true),
      entry('ActionMenu', 'A button that opens a list of actions.', 'Ready', true),
      entry('Button', 'Starts an action on a page or in a form.', 'Ready', true),
      entry('CopyButton', 'Copies a text to the clipboard and says how it went.', 'Ready', true),
      entry('IconButton', 'A button that shows an icon in place of a text label.', 'Ready', true),
      entry('SegmentedControl', 'Chooses one option among a few, like a period or a view.', 'Ready', true),
    ],
  },
  {
    title: 'Form controls',
    items: [
      entry('Autocomplete', 'Filters a list as you type, and can add a new value.', 'Ready', true),
      entry('Checkbox', 'Chooses several options from a short list.', 'Ready', true),
      entry('CheckboxGroup', 'Renders a set of checkboxes with one label.', 'Ready', true),
      entry('DateRangePicker', 'Chooses a period, with a calendar and shortcuts.', 'Ready', true),
      entry('FormControl', 'Wraps a field with a label, a caption and a message.', 'Ready', true),
      entry('PasswordInput', 'A password field with a button that shows or hides it.', 'Ready', true),
      entry('PasswordRules', 'Lists what a new password needs and marks each rule as people type.', 'Ready', true),
      entry('Radio', 'Chooses one option from a short list.', 'Ready', true),
      entry('RadioGroup', 'Renders a short list of options where only one is chosen.', 'Ready', true),
      entry('SearchField', 'A text field made for searching, with a clear button.', 'Ready', true),
      entry('Select', 'Chooses one option from a list, with the Breu dropdown.', 'Ready', true),
      entry('Textarea', 'Text with several lines.', 'Ready', true),
      entry('TextInput', 'One line of text, in four sizes.', 'Ready', true),
      entry('TextInputWithTokens', 'A text input for a value that is a list.', 'Ready', true),
      entry('ToggleSwitch', 'Turns something on or off, with an immediate effect.', 'Ready', true),
    ],
  },
  {
    title: 'Navigation',
    items: [
      entry('Breadcrumbs', 'Shows where the page is in the site.', 'Ready', true),
      entry('Link', 'Takes people to another page, site or file.', 'Ready', true),
      entry('NavList', 'A vertical list of navigation links, with groups and nested items.', 'Ready', true),
      entry('Pagination', 'Moves between pages of a list.', 'Ready', true),
      entry('UnderlineTabs', 'Titles in a row that link to pages or swap the content of the same page.', 'Ready', true),
    ],
  },
  {
    title: 'Overlays',
    items: [
      entry('AnchoredOverlay', 'Opens a floating surface next to an element, and keeps it there.', 'Ready', true),
      entry('ConfirmationDialog', 'Asks people to confirm or cancel an important or destructive action.', 'Ready', true),
      entry('Dialog', 'A surface that takes over the page, for a task or a decision.', 'Ready', true),
      entry('Overlay', 'The base of floating surfaces: Esc, click outside and focus.', 'Ready', true),
      entry('Popover', 'Calls attention to an element, with a caret that points at it.', 'Ready', true),
      entry('Tooltip', 'Adds context to a control on hover and on keyboard focus.', 'Ready', true),
    ],
  },
  {
    title: 'Avatars and labels',
    items: [
      entry('Avatar', 'The picture of a person or an organization.', 'Ready', true),
      entry('AvatarStack', 'Several avatars in little space.', 'Ready', true),
      entry('CounterLabel', 'A count beside a navigation item or a button.', 'Ready', true),
      entry('Label', 'A category or a status.', 'Ready', true),
      entry('NotificationBadge', 'A count or a dot on the corner of something, to say there is news.', 'Ready', true),
      entry('LabelGroup', 'Related labels, hiding what does not fit.', 'Ready', true),
      entry('Token', 'A compact representation of an object, like a label or a chosen value.', 'Ready', true),
    ],
  },
  {
    title: 'Feedback',
    items: [
      entry('Banner', 'A highlighted message about the page or a section.', 'Ready', true),
      entry('Blankslate', 'An empty state: why there is nothing and what to do.', 'Ready', true),
      entry('InlineMessage', 'A short message next to a field or an action.', 'Ready', true),
      entry('ProgressBar', 'Shows how complete something is, or the parts of a whole.', 'Ready', true),
      entry('SkeletonAvatar', 'A placeholder for a loading avatar.', 'Ready', true),
      entry('SkeletonBox', 'A placeholder for a loading image or block.', 'Ready', true),
      entry('SkeletonText', 'A placeholder for loading text.', 'Ready', true),
      entry('Spinner', 'Shows that something is loading, with no known end.', 'Ready', true),
      entry('Toast', 'A quick confirmation, with an optional undo.', 'Ready', true),
    ],
  },
  {
    title: 'Layout',
    items: [
      entry('AppShell', 'The frame of an app: header, navigation and content.', 'Ready', true),
      entry('Container', 'The width and side margins of a page.', 'Ready', true),
      entry('PageHeader', 'The top of a page: title, context and actions.', 'Ready', true),
      entry('SplitPageLayout', 'A side pane next to the content of a page.', 'Ready', true),
      entry('Stack', 'Children in a column or a row, evenly spaced.', 'Ready', true),
    ],
  },
  {
    title: 'Data display',
    items: [
      entry('Card', 'A box that groups the content of one subject.', 'Ready', true),
      entry('Code', 'A short piece of code or a technical name, inside a text.', 'Ready', true),
      entry('CodeBlock', 'Several lines of code, with a button to copy them.', 'Ready', true),
      entry('StatCard', 'One number with its context.', 'Ready', true),
      entry('Table', 'Records in rows and columns, to compare, sort and act on.', 'Ready', true),
    ],
  },
]

/** Componentes que já têm página, em ordem alfabética: é o que aparece no menu. */
export const documentedComponents = componentGroups
  .flatMap((group) => group.items)
  .filter((item) => item.docs)
  .sort((a, b) => a.name.localeCompare(b.name))
