import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeBlock } from '../../../components/atoms/CodeBlock/CodeBlock.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function InstallationPage() {
  return (
    <DocsPage title="Installation" description="How to use Breu in another project: install the package, import the styles and start the theme">
      <DocsSection id="overview" title="Overview">
        <p>
          Breu is a package called {c('@pontessx/breu')}. It has the React components, the hooks and the theme, and three CSS
          files: the tokens, the styles of the components, and an optional page base. Follow the steps in order.
        </p>
        <DocsTable
          columns={['Step', 'You get', 'Needed']}
          rows={[
            ['1. Install', 'The package and the libraries it uses', 'Yes'],
            ['2. Styles', 'Colors, spacing and type in light and dark, and the look of every component', 'Yes'],
            ['3. Fonts', 'Archivo and Geist Mono', 'Yes'],
            ['4. Router, toasts and theme', 'The pieces some components need around the app', 'Theme: yes. Router: for links. Toasts: if you use them'],
            ['5. Components', 'Import and use', 'Yes'],
          ]}
        />
      </DocsSection>

      <DocsSection id="requirements" title="Requirements">
        <ul>
          <li>React 19.2 or newer.</li>
          <li>react-router-dom 7 or newer. Links, breadcrumbs, navigation and tabs use it, so the app needs a router.</li>
          <li>A bundler that imports CSS, like Vite.</li>
        </ul>
      </DocsSection>

      <DocsSection id="steps" title="Steps">
        <DocsSubsection id="install" title="1. Install">
          <p>
            React, react-dom, react-router-dom and lucide-react are peer dependencies: the app owns them, and Breu uses the
            copies the app already has. If the project has them, the first command is enough.
          </p>
          <CodeBlock title="Terminal">{`npm install @pontessx/breu
npm install react react-dom react-router-dom lucide-react`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="styles" title="2. Styles">
          <p>
            Import the tokens first, then the styles of the components, once, at the start of the app. The tokens hold the
            light and the dark values. After that, any style in the app can use the variables, like{' '}
            {c('var(--color-text)')}.
          </p>
          <CodeBlock title="main.tsx">{`import '@pontessx/breu/tokens.css'
import '@pontessx/breu/styles.css'
import '@pontessx/breu/base.css' // optional`}</CodeBlock>
          <p>
            {c('base.css')} is optional. It sets {c('box-sizing: border-box')} on every element, removes the page margin, and
            gives the page the Breu background, text color and font.
          </p>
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

        <DocsSubsection id="app" title="4. Router, toasts and theme">
          <p>
            Wrap the app in a router, and in {c('ToastProvider')} if you use toasts. Call {c('initTheme()')} once, before the
            first render: it reads the saved choice, or the system setting, and writes it on the <b>html</b> element. See the
            Theming page.
          </p>
          <CodeBlock title="main.tsx">{`import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastProvider, initTheme } from '@pontessx/breu'
import '@pontessx/breu/tokens.css'
import '@pontessx/breu/styles.css'
import { App } from './App.tsx'

initTheme()

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ToastProvider>
      <App />
    </ToastProvider>
  </BrowserRouter>,
)`}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="components" title="5. Components">
          <p>Everything is a named import from the package, with its types.</p>
          <CodeBlock title="Page.tsx">{`import { Card } from '@pontessx/breu'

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
          <p>
            The package exports the components and hooks that have a page in this site. The pages that only organize the site,
            like the sidebar and the docs tables, are not part of it.
          </p>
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
