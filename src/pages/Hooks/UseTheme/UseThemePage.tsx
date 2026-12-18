import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ThemeToggle } from '../../../components/molecules/ThemeToggle/ThemeToggle.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { useTheme } from '../../../theme/useTheme.ts'
import { c, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = ["import { useTheme } from './theme/useTheme.ts'"]

function ThemeDemo() {
  const theme = useTheme()
  return (
    <div style={{ ...stack, flexDirection: 'row', alignItems: 'center' }}>
      <span>
        Current mode: <b>{theme}</b>
      </span>
      <ThemeToggle />
    </div>
  )
}

export function UseThemePage() {
  return (
    <HookPage
      name="useTheme"
      source="src/theme/useTheme.ts"
      importFrom="./theme/useTheme.ts"
      related={[
        <>
          <Link inline to="/react/theming">Theming</Link>: how the mode works, and how to change it with {c('setTheme')}.
        </>,
        <>
          <Link inline to="/components/themetoggle">ThemeToggle</Link>: the button that switches the mode.
        </>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Most of the time you do not need it: a component styled with {c('--color-*')} follows the mode on its own. Read
            it when JavaScript has to know, like for a chart drawn on a canvas. Use the toggle to see it change.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="ModeLabel"
            setup="const theme = useTheme()"
            code={`<span>Current mode: {theme}</span>`}
          >
            <ThemeDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <p>
          {c('useTheme()')} takes no argument and returns {c("'light'")} or {c("'dark'")}. The component renders again
          when the mode changes, from any source: the toggle, another tab or the system setting.
        </p>
        <DocsTable
          columns={['Returns', 'Type', 'Description']}
          rows={[[c('theme'), c("'light' | 'dark'"), 'Read from the data-theme attribute of the html element.']]}
        />
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>Use a CSS variable when you can. A color from {c('--color-*')} needs no hook.</li>
          <li>Never branch on the mode to pick a hex value. Read the variable with {c('getComputedStyle')} instead.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
