import { ChevronDown, ChevronUp } from 'lucide-react'
import { useId, useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Checkbox } from '../../../components/atoms/Checkbox/Checkbox.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Select } from '../../../components/atoms/Select/Select.tsx'
import { Textarea } from '../../../components/atoms/Textarea/Textarea.tsx'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'
import { AvatarStack } from '../../../components/molecules/AvatarStack/AvatarStack.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { LabelGroup } from '../../../components/molecules/LabelGroup/LabelGroup.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const CATEGORIES = ['Rent', 'Groceries', 'Transport', 'Leisure', 'Health', 'Education', 'Savings']
const PEOPLE = ['Ana Souza', 'Bruno Lima', 'Carla Dias', 'Diego Alves', 'Elisa Rocha', 'Fábio Reis']

/** Mostrar mais: o botão diz o que abre, e o que abre vem logo depois dele no código. */
function ShowMoreDemo() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const shown = open ? CATEGORIES : CATEGORIES.slice(0, 3)
  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: '100%', maxWidth: '20rem' }}>
      <ul id={id} style={{ margin: 0, paddingInlineStart: '1.25rem' }}>
        {shown.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <div>
        <Button
          size="sm"
          variant="ghost"
          trailingVisual={open ? ChevronUp : ChevronDown}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show fewer categories' : `Show ${CATEGORIES.length - 3} more categories`}
        </Button>
      </div>
    </div>
  )
}

/** Campos opcionais: aparecem logo depois da escolha que os pede. */
function OptionalFieldsDemo() {
  const [note, setNote] = useState(false)
  const [repeat, setRepeat] = useState(false)
  return (
    <div style={{ display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '22rem' }}>
      <Checkbox checked={note} onChange={(event) => setNote(event.target.checked)}>
        Add a note
      </Checkbox>
      {note && (
        <FormControl>
          <FormControl.Label>Note</FormControl.Label>
          <Textarea />
        </FormControl>
      )}
      <Checkbox checked={repeat} onChange={(event) => setRepeat(event.target.checked)}>
        Repeat this transaction
      </Checkbox>
      {repeat && (
        <FormControl>
          <FormControl.Label>How often</FormControl.Label>
          <Select defaultValue="monthly">
            <Select.Option value="weekly">Every week</Select.Option>
            <Select.Option value="monthly">Every month</Select.Option>
            <Select.Option value="yearly">Every year</Select.Option>
          </Select>
        </FormControl>
      )}
    </div>
  )
}

export function ProgressiveDisclosurePage() {
  return (
    <DocsPage title="Progressive disclosure" description="How to show what matters first and keep the rest one step away">
      <p>
        Most people need a few things most of the time. Progressive disclosure puts those first and keeps the rest one step
        away, so a page stays easy to scan without taking anything from the people who need the details. The trick is to hide
        the right things, and to make the way to them obvious.
      </p>

      <DocsSection id="choosing" title="Choosing a mechanism">
        <DocsTable
          columns={['Mechanism', 'Use when', 'Component']}
          rows={[
            ['Show more', 'A list or a text is longer than most people need.', 'A Button with aria-expanded'],
            ['An overflow menu', 'Some actions do not fit, or are used rarely.', 'ActionMenu, or the “…” of ActionBar'],
            ['A “+N” counter', 'A group of tags or people is longer than the space.', 'LabelGroup, AvatarStack, TextInputWithTokens'],
            ['An optional field', 'A field only matters after a choice.', 'Checkbox, ToggleSwitch or Radio, then the field'],
            ['Detail on demand', 'The detail of one item is too much for the list.', 'Dialog, Popover or a SplitPageLayout pane'],
          ]}
        />
        <p>
          Breu has no accordion, for a section that opens and closes. Use one of the mechanisms above, or a button with{' '}
          {c('aria-expanded')} that controls a region, as in the example below.
        </p>
      </DocsSection>

      <DocsSection id="show-more" title="Show more">
        <p>
          Show the first few items and a button that says what it opens and how many. The new items follow the button in the
          reading order, and focus stays on the button.
        </p>
        <DocsExample>
          <ShowMoreDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="optional-fields" title="Optional fields">
        <p>
          Ask for the extra field only when the person says it applies. The field appears right after the choice, so the
          keyboard order stays natural. See <Link inline to="/patterns/forms">Forms</Link>.
        </p>
        <DocsExample>
          <OptionalFieldsDemo />
        </DocsExample>
      </DocsSection>

      <DocsSection id="counters" title="Groups that collapse">
        <p>
          Show as many as fit and keep the rest behind a counter. The counter opens the whole list, and the group keeps its name.
        </p>
        <DocsExample layout="row">
          <ShowcaseItem title="LabelGroup" caption="Three visible, the rest behind +N.">
            <LabelGroup aria-label="Categories" visibleChildCount={3}>
              {CATEGORIES.map((name) => (
                <Label key={name}>{name}</Label>
              ))}
            </LabelGroup>
          </ShowcaseItem>
          <ShowcaseItem title="AvatarStack" caption="Closed, it shows a few. It opens on hover and focus.">
            <AvatarStack aria-label="People on this account">
              {PEOPLE.map((name) => (
                <Avatar key={name} alt={name} />
              ))}
            </AvatarStack>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="rules" title="Rules">
        <ul>
          <li>Never hide an error, a required field, the state of something or the main action.</li>
          <li>Name the control for what it opens: “Show 4 more categories”, not “More” or an arrow alone.</li>
          <li>Go one level deep. A disclosure inside a disclosure is a sign that the page needs two pages.</li>
          <li>Hide by frequency, not by importance. What most people use every time stays visible.</li>
          <li>Do not put the only way to do something behind a hover. Touch and keyboard have no hover.</li>
          <li>Keep what the person opened open while they stay on the page.</li>
        </ul>
        <DocsExample layout="row">
          <ShowcaseItem title="Do" tone="do" caption="The button says what is hidden.">
            <Button size="sm" variant="ghost" trailingVisual={ChevronDown}>Show 4 more categories</Button>
          </ShowcaseItem>
          <ShowcaseItem title="Don’t" tone="dont" caption="It does not say what opens.">
            <Button size="sm" variant="ghost" trailingVisual={ChevronDown}>More</Button>
          </ShowcaseItem>
        </DocsExample>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>A control that shows and hides has {c('aria-expanded')}, and {c('aria-controls')} points to what it controls.</li>
          <li>It is a real button, reachable with the keyboard and activated by Enter and Space.</li>
          <li>Hidden content is really hidden: not in the tab order and not read by a screen reader.</li>
          <li>When content appears after the control, do not move focus. Move it only for something that takes over, like a dialog.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link to="/components/button">Button</Link>, <Link to="/components/checkbox">Checkbox</Link> and <Link to="/components/formcontrol">FormControl</Link>, for the controls.</li>
          <li><Link inline to="/components/labelgroup">LabelGroup</Link> and <Link inline to="/components/avatarstack">AvatarStack</Link>, for groups that collapse.</li>
          <li><Link inline to="/components/actionmenu">ActionMenu</Link>, for the actions that do not fit.</li>
          <li><Link inline to="/components/splitpagelayout">SplitPageLayout</Link>, for the detail of an item.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
