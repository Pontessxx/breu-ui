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
