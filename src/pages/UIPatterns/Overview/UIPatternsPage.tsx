import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './UIPatternsPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

const patterns = [
  { slug: 'data-visualization', title: 'Data visualization', summary: 'Charts and graphs that show complex data clearly, as in dashboards.' },
  { slug: 'dates-numbers-currency', title: 'Dates, numbers and currency', summary: 'Show amounts and dates so they are read right and never misunderstood.' },
  { slug: 'empty-states', title: 'Empty states', summary: 'Tell people why a space is empty and what to do next.' },
  { slug: 'errors-and-degraded-states', title: 'Errors and degraded states', summary: 'Say what failed, what is safe and what to do, and keep working when you can.' },
  { slug: 'forms', title: 'Forms', summary: 'Ask for information with the least effort and the least mental load.' },
  { slug: 'loading', title: 'Loading', summary: 'Keep people informed while they wait for content or an action.' },
  { slug: 'navigation', title: 'Navigation', summary: 'Help people know where they are and where they can go next.' },
  { slug: 'notification-messaging', title: 'Notification messaging', summary: 'Give feedback, context and news with the right message component.' },
  { slug: 'progressive-disclosure', title: 'Progressive disclosure', summary: 'Show what matters first and keep the rest one step away.' },
  { slug: 'responsive-layout', title: 'Responsive layout', summary: 'Change a page from a phone to a wide screen without losing anything.' },
  { slug: 'saving', title: 'Saving', summary: 'Store and update content so the change is clear, fast and trustworthy.' },
  { slug: 'tables-and-lists', title: 'Tables and lists', summary: 'Show rows of data so people can compare, find and act on them.' },
]

export function UIPatternsPage() {
  return (
    <DocsPage title="UI patterns" description="Design guidelines for common workflows, built with Breu components">
      <p>
        A UI pattern is a recipe for a problem that appears in many places in a product: asking for information, showing that
        something is loading, saving a change. It says which components to use, how to arrange them and which rules decide the
        details, so two teams solving the same problem build the same thing.
      </p>

      <DocsSection id="how-they-differ" title="How patterns differ from other parts">
        <DocsTable
          columns={['Part', 'What it answers', 'Example']}
          rows={[
            [c('Component'), 'What is this piece, and how do I use it?', 'TextInput, with its props and states'],
            [c('UI pattern'), 'How do I solve this problem with several components?', 'Forms: labels, order, sizes and validation'],
            [c('Scenario pattern'), 'How does this action work from start to end?', 'Delete: where it happens, the confirmation, the message'],
          ]}
        />
        <p>
          A pattern is built only with Breu components, and each page links to the ones it uses. One scenario can use several
          patterns: deleting uses saving, notification messaging and loading.
        </p>
      </DocsSection>

      <DocsSection id="how-to-use" title="How to use them">
        <ul>
          <li>Start from the pattern, then open the component pages for the details of each piece.</li>
          <li>Follow the pattern as the default. Break it only when you have a reason, and write the reason down.</li>
          <li>The accessibility rules in a pattern are part of it. They are not optional.</li>
        </ul>
      </DocsSection>

      <DocsSection id="patterns" title="Patterns">
        <ul className="pattern-overview">
          {patterns.map((pattern) => (
            <li key={pattern.slug}>
              <Card>
                <Card.Body>
                  <Card.Heading to={`/patterns/${pattern.slug}`}>{pattern.title}</Card.Heading>
                  <Card.Description>{pattern.summary}</Card.Description>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
