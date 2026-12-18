import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { useDisclosure } from '../../../hooks/useDisclosure.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage, Panel } from '../hook.tsx'

const IMPORTS = [
  "import { ChevronDown, ChevronRight } from 'lucide-react'",
  "import { Button } from './components/atoms/Button/Button.tsx'",
  "import { useDisclosure } from './hooks/useDisclosure.ts'",
]

function DetailsDemo() {
  const { open, triggerProps, contentProps } = useDisclosure()
  return (
    <div style={stack}>
      <Button variant="secondary" leadingVisual={open ? ChevronDown : ChevronRight} {...triggerProps}>
        {open ? 'Hide details' : 'Show details'}
      </Button>
      <div {...contentProps}>
        <Panel>Opened on 12 March, settles in two business days.</Panel>
      </div>
    </div>
  )
}

function ControlledDemo() {
  const [open, setOpen] = useState(true)
  const disclosure = useDisclosure({ open, onOpenChange: setOpen })
  return (
    <div style={stack}>
      <Button variant="secondary" {...disclosure.triggerProps}>
        {open ? 'Hide fees' : 'Show fees'}
      </Button>
      <div {...disclosure.contentProps}>
        <Panel>Transfers between your own accounts have no fee.</Panel>
      </div>
      <p style={{ margin: 0 }}>The parent knows it is {open ? 'open' : 'closed'}.</p>
    </div>
  )
}

export function UseDisclosurePage() {
  return (
    <HookPage
      name="useDisclosure"
      source="src/hooks/useDisclosure.ts"
      importFrom="./hooks/useDisclosure.ts"
      related={[
        <>{hookLink('useOnEscapePress')} and {hookLink('useClickOutside')}: to close the area the way a popover does.</>,
        <>{hookLink('useKeyboardShortcut')}: to open it from the keyboard.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Spread {c('triggerProps')} on the button and {c('contentProps')} on the content. The button gets{' '}
            {c('aria-expanded')} and {c('aria-controls')}, and the closed content gets {c('hidden')}.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="TransactionDetails"
            setup={`const { open, triggerProps, contentProps } = useDisclosure()`}
            code={`<Button leadingVisual={open ? ChevronDown : ChevronRight} {...triggerProps}>
  {open ? 'Hide details' : 'Show details'}
</Button>
<div {...contentProps}>Opened on 12 March, settles in two business days.</div>`}
          >
            <DetailsDemo />
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="controlled" title="Controlled">
          <p>Pass {c('open')} and {c('onOpenChange')} when the parent owns the state. The hook then keeps none.</p>
          <CodeExample
            imports={[...IMPORTS, "import { useState } from 'react'"]}
            name="Fees"
            setup={`const [open, setOpen] = useState(true)
const disclosure = useDisclosure({ open, onOpenChange: setOpen })`}
            code={`<Button {...disclosure.triggerProps}>{open ? 'Hide fees' : 'Show fees'}</Button>
<div {...disclosure.contentProps}>Transfers between your own accounts have no fee.</div>`}
          >
            <ControlledDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Option', 'Type', 'Default', 'Description']}
          rows={[
            [c('defaultOpen'), c('boolean'), c('false'), 'Open at the start, when the hook keeps the state.'],
            [c('open'), c('boolean'), '–', 'Controls the state from outside.'],
            [c('onOpenChange'), c('(open: boolean) => void'), '–', 'Called with the next value, controlled or not.'],
          ]}
        />
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[
            [c('open'), c('boolean'), 'Whether the content is shown.'],
            [c('toggle, show, hide'), c('() => void'), 'Change the state.'],
            [c('setOpen'), c('(open: boolean) => void'), 'Set it directly.'],
            [c('triggerProps'), c('{ aria-expanded, aria-controls, onClick }'), 'For the button that opens and closes.'],
            [c('contentProps'), c('{ id, hidden }'), 'For the content. The id is unique and stable.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The trigger must be a real button, so Enter and Space work and it can be reached with Tab.</li>
          <li>{c('hidden')} removes the content from the reading order too, so a closed area is not read.</li>
          <li>Keep the label of the trigger meaningful when it changes, as in {c('Show details')} and {c('Hide details')}.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
