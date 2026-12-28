import { Code } from '../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ComponentStatusPage() {
  return (
    <DocsPage title="Component status" description="Indicates whether a component is ready for use in production applications">
      <p>
        Every Breu component has one of three statuses: experimental, ready or deprecated. A component that is not built in
        React yet is listed at the end, and has no status.
      </p>

      <DocsSection id="experimental" title="Experimental">
        <p>
          A component that is a work in progress. It can be used, depending on how mature it is, but its API and its look
          can still change. No Breu component is experimental right now.
        </p>
      </DocsSection>

      <DocsSection id="ready" title="Ready">
        <p>
          A component that is no longer experimental and can be used. It is built in React with Breu tokens only, and has a
          story for each variant. A breaking change comes with a new major version of the library and a way to migrate.
        </p>
        <DocsTable
          columns={['Component', 'Use']}
          rows={[
            [c('Button'), 'Primary, secondary, ghost and danger actions, in sizes sm to xl'],
            [c('IconButton'), 'A button with only an icon, with the same variants and sizes'],
            [c('TextInput'), 'One line of text, in sizes sm to xl'],
            [c('Textarea'), 'Text with several lines'],
            [c('Checkbox'), 'A choice that is on or off'],
            [c('Radio'), 'One option of a RadioGroup'],
            [c('ToggleSwitch'), 'On and off, with an immediate effect'],
            [c('Select'), 'One choice from a list, with the Breu dropdown'],
            [c('SegmentedControl'), 'One choice among a few, like a period or a view'],
            [c('FormControl'), 'The label, caption and validation around a field'],
            [c('UnderlineTabs'), 'Titles in a row that link to pages or swap the content of the same page'],
            [c('AnchoredOverlay'), 'A floating surface next to an element, that follows it'],
            [c('ConfirmationDialog'), 'Confirm or cancel an important or destructive action'],
            [c('Dialog'), 'A surface that takes over the page for a task or a decision'],
            [c('Overlay'), 'The base of the floating surfaces. Private: prefer the others'],
            [c('Popover'), 'Calls attention to an element, with a caret that points at it'],
            [c('Tooltip'), 'Context for a control, on hover and on focus'],
            [c('Banner'), 'A highlighted message about the page or a section'],
            [c('InlineMessage'), 'A short message next to a field or an action'],
            [c('Pagination'), 'Move between pages of a list'],
            [c('TextInputWithTokens'), 'A text input for a value that is a list'],
            [c('CheckboxGroup'), 'A set of checkboxes with one label, caption and message'],
            [c('RadioGroup'), 'A short list of options where only one is chosen'],
            [c('Link'), 'Take people to another page, site or file'],
            [c('Breadcrumbs'), 'Where the page is in the site, with a link to each level'],
            [c('NavList'), 'A vertical list of navigation links, with groups and nested items'],
            [c('Token'), 'A compact representation of an object'],
            [c('Spinner'), 'An indeterminate loading indicator'],
            [c('SkeletonAvatar'), 'A placeholder for a loading avatar'],
            [c('SkeletonBox'), 'A placeholder for a loading image or block'],
            [c('SkeletonText'), 'A placeholder for loading text'],
            [c('Toast'), 'A quick confirmation, with an optional undo'],
            [c('Avatar'), 'The picture of a person or an organization'],
            [c('AvatarStack'), 'Several avatars in little space'],
            [c('CounterLabel'), 'A count beside a navigation item or a button'],
            [c('Label'), 'A category or a status'],
            [c('LabelGroup'), 'Related labels, hiding what does not fit'],
            [c('NotificationBadge'), 'A count or a dot on the corner of something, to say there is news'],
            [c('PageHeader'), 'The top of a page: title, context and actions'],
            [c('AppShell'), 'The frame of an app: header, navigation and content'],
            [c('SplitPageLayout'), 'A side pane next to the content of a page'],
            [c('Stack'), 'Children in a column or a row, evenly spaced'],
            [c('Container'), 'The width and side margins of a page'],
            [c('Card'), 'A box that groups the content of one subject'],
            [c('StatCard'), 'One number with its context'],
            [c('DateRangePicker'), 'Chooses a period, with a calendar and shortcuts'],
            [c('Table'), 'Records in rows and columns'],
            [c('Blankslate'), 'An empty state: why there is nothing and what to do'],
            [c('ProgressBar'), 'How complete something is, or the parts of a whole'],
            [c('Autocomplete'), 'Type to filter a list, or add a new value'],
            [c('ActionBar'), 'A row of icon buttons with dividers and an overflow menu'],
            [c('ActionMenu'), 'A button that opens a list of actions'],
            [c('ActionList'), 'A list of actions or choices, with icons, descriptions and groups'],
            [c('SearchField'), 'A text field made for searching, with a clear button'],
            [c('PasswordInput'), 'A password field with a button that shows or hides it'],
            [c('PasswordRules'), 'Lists what a new password needs and marks each rule as people type'],
            [c('CopyButton'), 'Copies a text to the clipboard and says how it went'],
            [c('Code'), 'A short piece of code or a technical name, inside a text'],
            [c('CodeBlock'), 'Several lines of code, with a button to copy them'],
          ]}
        />
      </DocsSection>

      <DocsSection id="deprecated" title="Deprecated">
        <p>
          A component that will be removed and should be avoided. Its documentation says what to use instead, and using it
          shows a warning. No Breu component is deprecated yet.
        </p>
      </DocsSection>

      <DocsSection id="not-built-yet" title="Not built yet">
        <p>
          These have no React component in Breu on purpose.
        </p>
        <DocsTable
          columns={['Component', 'Use']}
          rows={[
            ['Charts', 'Line, bar and area charts. Each product builds them with its own library and the Breu chart tokens'],
          ]}
        />
      </DocsSection>
    </DocsPage>
  )
}
