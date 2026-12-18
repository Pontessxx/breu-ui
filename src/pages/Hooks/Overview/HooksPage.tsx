import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import { hooks } from '../hooks.ts'
import './HooksPage.scss'

export function HooksPage() {
  return (
    <DocsPage title="Hooks" description="React hooks for the cases where a Breu component does not fit">
      <p>
        Some behavior of Breu is available as a hook, for when you build your own surface and a component would not work as
        well. Each hook does one thing, takes plain arguments and cleans up after itself.
      </p>
      <p>
        React already ships its own hooks, such as <Code size="md">useState</Code> and <Code size="md">useEffect</Code>,
        and they are not listed here. These are custom hooks: plain functions, built on top of those, that keep a piece of
        repeated logic in one place. For example, <Code size="md">useLocalStorage</Code> is not part of React. Underneath it
        uses <Code size="md">useSyncExternalStore</Code>, and adds the storage, the JSON and the fallback when the browser
        denies access.
      </p>
      <DocsSection id="hooks" title="Hooks">
        <ul className="hooks-overview">
          {hooks.map((hook) => (
            <li key={hook.name}>
              <Card>
                <Card.Body>
                  <Card.Heading to={`/hooks/${hook.name}`}>{hook.name}</Card.Heading>
                  <Card.Description>{hook.summary}</Card.Description>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
