import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import { scenarios } from '../scenarios.tsx'

export function ScenarioPatternsPage() {
  return (
    <DocsPage title="Scenario patterns" description="Common actions and events in a product built with Breu, organized by theme">
      <p>
        A scenario pattern describes a common action, like deleting, filtering or editing. A UI pattern solves a layout or
        interaction problem. One scenario can use several UI patterns: deleting uses{' '}
        <Link inline to="/patterns/saving">saving</Link>, <Link inline to="/patterns/notification-messaging">notification messaging</Link>{' '}
        and <Link inline to="/patterns/loading">loading</Link>. Each scenario lists the ones it relies on.
      </p>
      <p>
        Each scenario has the same parts: where it happens, how to build it with Breu components, and the principles that
        decide the details.
      </p>
      <DocsSection id="scenarios" title="Scenarios">
        <ul className="scenario-overview">
          {scenarios.map((scenario) => (
            <li key={scenario.slug}>
              <Card>
                <Card.Body>
                  <Card.Heading to={`/scenario-patterns/${scenario.slug}`}>{scenario.title}</Card.Heading>
                  <Card.Description>{scenario.summary}</Card.Description>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
