import { Bell, Check, EllipsisVertical, Flag, Heart, Inbox, Trash2 } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const ICON_BUTTON = "import { IconButton } from './components/atoms/IconButton/IconButton.tsx'"

export function IconButtonOverviewPage() {
  return (
    <ComponentPage
      name="IconButton"
      slug="iconbutton"
      description="IconButton is used for buttons that show an icon in place of a text label"
      status="Ready"
      source="src/components/atoms/IconButton"
      storybookId="atoms-iconbutton"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Pass the {c('icon')} and an {c('aria-label')}. The label is the accessible name, because there is no visible text,
            and it is also the tooltip. The button is a native {c('<button>')}, and its type is {c('button')}.
          </p>
          <CodeExample
            imports={["import { Heart } from 'lucide-react'", ICON_BUTTON]}
            name="DefaultIconButton"
            code={`<IconButton icon={Heart} aria-label="Favorite" />`}
          >
            <IconButton icon={Heart} aria-label="Favorite" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="style-variants" title="Style variants">
          <p>The variants are the same as the Button: {c('primary')}, {c('secondary')} (the default), {c('ghost')} and {c('danger')}.</p>
          <CodeExample
            imports={["import { Heart, Trash2 } from 'lucide-react'", ICON_BUTTON]}
            name="IconButtonVariants"
            code={`<IconButton variant="primary" icon={Heart} aria-label="Favorite" />
<IconButton variant="secondary" icon={Heart} aria-label="Favorite" />
<IconButton variant="ghost" icon={Heart} aria-label="Favorite" />
<IconButton variant="danger" icon={Trash2} aria-label="Delete job" />`}
          >
            <ShowcaseItem title="primary" caption="The main action.">
              <IconButton variant="primary" icon={Heart} aria-label="Favorite" />
            </ShowcaseItem>
            <ShowcaseItem title="secondary" caption="The default. It has a border.">
              <IconButton variant="secondary" icon={Heart} aria-label="Favorite" />
            </ShowcaseItem>
            <ShowcaseItem title="ghost" caption="No border. For toolbars and rows.">
              <IconButton variant="ghost" icon={Heart} aria-label="Favorite" />
            </ShowcaseItem>
            <ShowcaseItem title="danger" caption="An action that destroys data.">
              <IconButton variant="danger" icon={Trash2} aria-label="Delete job" />
            </ShowcaseItem>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="colors" title="Colors">
          <p>
            {c('color')} takes any Breu color, by its name without {c('--color-')}. The variant keeps the shape: {c('primary')}{' '}
            fills the background, {c('secondary')} colors the border and the icon, {c('ghost')} colors the icon.{' '}
            {c('iconColor')} picks the color of the icon, also over a {c('color')} background.
          </p>
          <CodeExample
            imports={["import { Check, Flag, Heart } from 'lucide-react'", ICON_BUTTON]}
            name="IconButtonColors"
            code={`<IconButton variant="primary" color="success" icon={Check} aria-label="Approve" />
<IconButton variant="ghost" color="warning" icon={Flag} aria-label="Flag" />
<IconButton variant="primary" color="accent-subtle" iconColor="accent" icon={Heart} aria-label="Favorite" />`}
          >
            <IconButton variant="primary" color="success" icon={Check} aria-label="Approve" />
            <IconButton variant="ghost" color="warning" icon={Flag} aria-label="Flag" />
            <IconButton variant="primary" color="accent-subtle" iconColor="accent" icon={Heart} aria-label="Favorite" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size-variants" title="Size variants">
          <p>The sizes are the control scale of Breu, the same as the Button. The button is as wide as it is tall.</p>
          <CodeExample
            imports={["import { Heart } from 'lucide-react'", ICON_BUTTON]}
            name="IconButtonSizes"
            code={`<IconButton size="sm" icon={Heart} aria-label="Favorite" />
<IconButton size="md" icon={Heart} aria-label="Favorite" />
<IconButton size="lg" icon={Heart} aria-label="Favorite" />
<IconButton size="xl" icon={Heart} aria-label="Favorite" />`}
          >
            <IconButton size="sm" icon={Heart} aria-label="Favorite" />
            <IconButton size="md" icon={Heart} aria-label="Favorite" />
            <IconButton size="lg" icon={Heart} aria-label="Favorite" />
            <IconButton size="xl" icon={Heart} aria-label="Favorite" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="in-a-group" title="In a group">
          <p>
            Buttons that belong together sit side by side. For a row that collapses into a menu when it runs out of space,
            use the ActionBar.
          </p>
          <CodeExample
            imports={["import { Bell, EllipsisVertical, Inbox } from 'lucide-react'", ICON_BUTTON]}
            name="IconButtonGroup"
            code={`<IconButton icon={Bell} aria-label="Notifications" />
<IconButton icon={Inbox} aria-label="Inbox" />
<IconButton icon={EllipsisVertical} aria-label="More options" />`}
          >
            <IconButton icon={Bell} aria-label="Notifications" />
            <IconButton icon={Inbox} aria-label="Inbox" />
            <IconButton icon={EllipsisVertical} aria-label="More options" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="loading" title="Loading">
          <p>
            {c('loading')} replaces the icon with a spinner and ignores clicks. The button stays focusable. The spinner is named
            with the {c('aria-label')}.
          </p>
          <CodeExample imports={["import { Heart } from 'lucide-react'", ICON_BUTTON]} name="LoadingIconButton" code={`<IconButton icon={Heart} aria-label="Favorite" loading />`}>
            <IconButton icon={Heart} aria-label="Favorite" loading />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="inactive" title="Inactive">
          <p>
            {c('inactive')} looks disabled, but the button stays focusable and still takes clicks. Use it when a system error
            makes the action unavailable, and explain why when the person clicks.
          </p>
          <CodeExample imports={["import { Heart } from 'lucide-react'", ICON_BUTTON]} name="InactiveIconButton" code={`<IconButton icon={Heart} aria-label="Favorite" inactive />`}>
            <IconButton icon={Heart} aria-label="Favorite" inactive />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <p>The button also takes every attribute of a native button, like {c('onClick')}, {c('disabled')} and {c('title')}.</p>
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('icon'), c('LucideIcon'), 'Required', 'The icon, centered in the button. It is hidden from screen readers.'],
            [c('aria-label'), c('string'), 'Required', 'The accessible name and the tooltip: “Delete job”. It says what the button does.'],
            [
              c('variant'),
              c('ButtonVariant'),
              c("'secondary'"),
              <>
                The shape: {c("'primary'")} (filled), {c("'secondary'")} (with a border), {c("'ghost'")} (no background) or{' '}
                {c("'danger'")} (filled in red).
              </>,
            ],
            [
              c('color'),
              c('ColorToken'),
              '–',
              <>
                Any Breu color, like {c("'success'")} or {c("'chart-1'")}. It fills {c("'primary'")}, colors the border and the
                icon of {c("'secondary'")} and the icon of {c("'ghost'")}. {c("'danger'")} ignores it.
              </>,
            ],
            [c('iconColor'), c('ColorToken'), '–', 'Any Breu color, for the icon only. It wins over the color the variant gives.'],
            [c('size'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Width and height, from the control scale.'],
            [c('inactive'), c('boolean'), c('false'), 'Looks disabled but stays focusable and takes clicks.'],
            [c('loading'), c('boolean'), c('false'), 'Shows a spinner and ignores clicks. The button stays focusable.'],
            [c('title'), c('string'), 'The aria-label', 'The native tooltip. Change it only to add detail.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
