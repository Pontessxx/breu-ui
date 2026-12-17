import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeBlock } from '../../../components/atoms/CodeBlock/CodeBlock.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function InstallationPage() {
  return (
    <DocsPage title="Installation" description="How to use Breu in another project: tokens, fonts, theme and components">
      <DocsSection id="overview" title="Overview">
        <p>
          Breu is made of tokens, which are plain CSS variables, and React components built on them. The tokens work in any
          app. The components need React. Follow the steps in order, and stop where your project has what it needs.
        </p>
        <Banner>
          <Banner.Title as="h3">Not on npm yet</Banner.Title>
          <Banner.Description>
            Breu is not published as a package, so for now you copy the files from the Breu project into yours. When a
            package exists, steps 1 to 3 will become a single install command.
          </Banner.Description>
        </Banner>
        <DocsTable
          columns={['Step', 'You get', 'Needed']}
          rows={[
            ['1. Dependencies', 'The libraries Breu uses', 'Yes'],
            ['2. Tokens', 'Colors, spacing, type and sizes, in light and dark', 'Yes'],
            ['3. Fonts', 'Archivo and Geist Mono', 'Yes'],
            ['4. Theme', 'The light and dark switch', 'If your app has both modes'],
            ['5. Sass', 'Functions and mixins for the tokens', 'If you write Sass'],
            ['6. Tailwind', 'A Tailwind theme with the same names', 'If you use Tailwind'],
            ['7. Components', 'The React components', 'If you want them'],
          ]}
        />
      </DocsSection>

      <DocsSection id="requirements" title="Requirements">
        <ul>
          <li>React 19 or newer.</li>
          <li>A bundler that imports CSS, like Vite.</li>
          <li>Node 20.19 or newer, or Node 22.12 or newer, if you use Vite.</li>
        </ul>
      </DocsSection>

      <DocsSection id="steps" title="Steps">
        <DocsSubsection id="dependencies" title="1. Dependencies">
          <p>
            The components use {c('lucide-react')} for icons, and {c('react-router-dom')} for links. Sass is only for the
            styles of the components.
          </p>
          <CodeBlock title="Terminal">{`npm install lucide-react react-router-dom
npm install -D sass`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="tokens" title="2. Tokens">
          <p>
            Copy <b>tokens.css</b>, from {c('src/styles/tokens')} in the Breu project, into your app. Import it once, before
            any other style. It holds the light and the dark values.
          </p>
          <CodeBlock title="main.tsx">{`import './styles/tokens/tokens.css'`}</CodeBlock>
          <p>From now on, any style can use the variables.</p>
          <CodeBlock title="Card.css">{`.card {
  padding: var(--space-md);
  border: var(--line-width) solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-raised);
  color: var(--color-text);
}`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="fonts" title="3. Fonts">
          <p>
            Breu uses Archivo for the interface and Geist Mono for code. Add them to the head of your page. Archivo comes in
            a width range, because Breu sets the width to 118%.
          </p>
          <CodeBlock title="index.html">{`<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet" />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400..700&display=swap" rel="stylesheet" />`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="theme" title="4. Theme">
          <p>
            Copy the folder {c('src/theme')} and start it once, before the first render. It reads the saved choice, or the
            system setting, and writes it on the <b>html</b> element. See the Theming page.
          </p>
          <CodeBlock title="main.tsx">{`import { initTheme } from './theme/theme.ts'

initTheme()`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="sass" title="5. Sass">
          <p>
            Copy <b>_tokens.scss</b> and <b>_breu.scss</b> from {c('src/styles')}, and tell your bundler where they are. You
            get the functions {c('color()')}, {c('space()')}, {c('radius()')}, {c('control()')} and {c('icon()')}, and the
            mixins {c('type()')}, {c('above()')} and {c('focus-ring')}.
          </p>
          <CodeBlock title="vite.config.ts">{`export default defineConfig({
  css: {
    preprocessorOptions: { scss: { loadPaths: ['src/styles'] } },
  },
})`}</CodeBlock>
          <CodeBlock title="Card.scss">{`@use 'breu';

.card {
  padding: breu.space(md);
  color: breu.color(text);
  @include breu.type(body);
}`}</CodeBlock>
          <p>
            The file {c('_breu.scss')} has a single line, {c("@forward './tokens/_tokens.scss';")}. It keeps the short name
            from pointing to the CSS file with the same name.
          </p>
        </DocsSubsection>

        <DocsSubsection id="tailwind" title="6. Tailwind">
          <p>
            For Tailwind 4, import the tokens first and the Breu theme last. The class names follow the token names:{' '}
            {c('--color-accent')} becomes {c('text-accent')}.
          </p>
          <CodeBlock title="index.css">{`@import "tailwindcss";
@import "./tokens.css";
@import "./tailwind.css";`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="components" title="7. Components">
          <p>
            Copy the folders of the components you want, from {c('src/components')}. Each folder has the component, its
            styles and its stories. A component that uses another one needs that folder too: Card, for example, needs
            nothing else, but Header needs Logo and ThemeToggle.
          </p>
          <CodeBlock title="Page.tsx">{`import { Card } from './components/molecules/Card/Card.tsx'

export function Page() {
  return (
    <Card>
      <Card.Body>
        <Card.Heading to="/primitives/color">Color</Card.Heading>
        <Card.Description>Every color token, in both modes.</Card.Description>
      </Card.Body>
    </Card>
  )
}`}</CodeBlock>
          <p>Components that have links need a router above them, like {c('RouterProvider')} from react-router-dom.</p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="storybook" title="Storybook">
        <p>
          Storybook is where you see every component, in light and dark, and check its contrast. It stays in the Breu project.
          To run it:
        </p>
        <CodeBlock title="Terminal">{`npm install
npm run storybook`}</CodeBlock>
        <p>
          It opens at {c('http://localhost:6006')}. To share it, {c('npm run build-storybook')} writes static files to{' '}
          {c('storybook-static')}, which any static host can serve.
        </p>
      </DocsSection>
    </DocsPage>
  )
}
