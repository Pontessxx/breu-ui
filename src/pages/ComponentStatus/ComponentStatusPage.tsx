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
          can still change. These are the ones whose rules are not in DESIGN.md yet, so the details are a proposal that the
          author still has to confirm.
        </p>
        <DocsTable
          columns={['Component', 'Use']}
          rows={[
            [c('TextInputWithTokens'), 'A text input for a value that is a list'],
            [c('CheckboxGroup'), 'A set of checkboxes with one label, caption and message'],
            [c('RadioGroup'), 'A short list of options where only one is chosen'],
            [c('Link'), 'Take people to another page, site or file'],
            [c('Breadcrumbs'), 'Where the page is in the site, with a link to each level'],
            [c('NavList'), 'A vertical list of navigation links, with groups and nested items'],
            [c('Token'), 'A removable pill that shows a chosen value'],
            [c('Spinner'), 'An indeterminate loading indicator'],
            [c('Skeleton'), 'The shape of content that is loading'],
            [c('ProgressBar'), 'A determinate loading indicator'],
            [c('Autocomplete'), 'Type to filter a list, or add a new value'],
            [c('ActionBar'), 'A row of icon buttons with dividers and an overflow menu'],
            [c('ActionMenu'), 'A button that opens a list of actions'],
          ]}
        />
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
            [c('Callout'), 'An alert in four states: info, success, warning and danger'],
            [c('InlineMessage'), 'A short message next to a field or an action'],
            [c('Toast'), 'A quick confirmation, with an optional undo'],
            [c('UnderlineNav'), 'Links to related views, shown side by side'],
            [c('AnchoredOverlay'), 'A floating surface next to an element, that follows it'],
            [c('ConfirmationDialog'), 'Confirm or cancel an important or destructive action'],
            [c('Dialog'), 'A surface that takes over the page for a task or a decision'],
            [c('Overlay'), 'The base of the floating surfaces. Private: prefer the others'],
            [c('Popover'), 'Calls attention to an element, with a caret that points at it'],
            [c('Tooltip'), 'Context for a control, on hover and on focus'],
            [c('Pagination'), 'Move between pages of a list'],
            [c('Card'), 'A block that links to another page'],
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
          These are in the HTML demo or in DESIGN.md, and have no React component. The first stage in DESIGN.md is button,
          field, tag and table. The button and the field are done, so the next ones are the {c('Tag')} and the {c('Table')}.
        </p>
        <DocsTable
          columns={['Component', 'Use']}
          rows={[
            [c('Tag'), 'A label for a status or a category'],
            [c('Table'), 'Rows and columns of data'],
            ['Stat card', 'A number with its context'],
            ['Empty state', 'What to show when there is nothing yet'],
            ['Modal', 'A dialog that asks for a decision'],
            ['Charts', 'Line, bar and area charts. Only a sample line chart exists, for the docs'],
          ]}
        />
      </DocsSection>
    </DocsPage>
  )
}
