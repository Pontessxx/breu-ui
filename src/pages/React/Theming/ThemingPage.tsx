import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeBlock } from '../../../components/atoms/CodeBlock/CodeBlock.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { TokenTable } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ThemingPage() {
  return (
    <DocsPage title="Theming" description="How the light and dark modes work, and how to switch between them">
      <DocsSection id="how-it-works" title="How it works">
        <p>
          The mode is one attribute on the <b>html</b> element: {c('data-theme="light"')} or {c('data-theme="dark"')}. Each
          value redefines the same {c('--color-*')} variables, so a component never needs to know which mode is on. Without
          the attribute, the page is light.
        </p>
        <TokenTable rows={[{ name: '--color-bg' }, { name: '--color-text', sample: 'text' }, { name: '--color-accent', sample: 'text' }]} />
        <Banner variant="warning">
          <Banner.Title as="h3">Only the semantic layer changes</Banner.Title>
          <Banner.Description>
            Palette tokens are the same in both modes. Use {c('--color-*')} in components, never a palette token or a hex
            value, or the color will not follow the mode.
          </Banner.Description>
        </Banner>
      </DocsSection>

      <DocsSection id="switching" title="Switching modes">
        <p>Breu has a small module, {c('theme.ts')}, with four functions.</p>
        <DocsTable
          columns={['Function', 'What it does']}
          rows={[
            [c('initTheme()'), 'Reads the saved choice, or the system setting, and sets the attribute. Call it once, before the first render.'],
            [c('getTheme()'), <>Returns {c("'light'")} or {c("'dark'")}, read from the attribute.</>],
            [c('setTheme(theme)'), 'Changes the mode, with a fade, and saves the choice.'],
            [c('subscribeTheme(callback)'), 'Calls you when the attribute changes, from any source. Returns a function that stops listening.'],
          ]}
        />
        <CodeBlock title="ThemeButton.tsx">{`import { getTheme, setTheme } from './theme/theme.ts'

function toggle() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}`}</CodeBlock>
        <p>The ThemeToggle component in the header already does this, and keeps its icon in sync.</p>
      </DocsSection>

      <DocsSection id="persistence" title="Persistence">
        <p>
          The choice is saved in {c('localStorage')}, under the key {c('breu-theme')}. When there is no saved choice, Breu
          follows the system setting, {c('prefers-color-scheme')}.
        </p>
        <DocsSubsection id="reading" title="Reading the mode in JavaScript">
          <p>
            Some things, like a chart drawn on a canvas, cannot use a CSS variable. Read the mode, and listen for changes.
          </p>
          <CodeBlock title="ModeLabel.tsx">{`import { useTheme } from './theme/useTheme.ts'

const theme = useTheme() // 'light' or 'dark'`}</CodeBlock>
          <p>
            See <Link inline to="/hooks/useTheme">useTheme</Link>.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="transition" title="The switch">
        <p>
          The whole page changes together, in a fade of 320ms, using View Transitions. While it runs, the transitions of
          each component are turned off, because otherwise every element would animate in its own time. The class{' '}
          {c('theme-switching')} marks that moment.
        </p>
        <p>
          With "reduce motion" on, or in a browser without View Transitions, the mode changes at once.
        </p>
      </DocsSection>

      <DocsSection id="testing" title="Testing both modes">
        <p>
          In Storybook, the toolbar has a switch for Light and Dark. It sets the same attribute, so a story shows exactly
          what the app would. Check every component in both.
        </p>
      </DocsSection>
    </DocsPage>
  )
}
