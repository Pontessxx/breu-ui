import { ArrowRight } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Card } from '../../../components/molecules/Card/Card.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const box = { width: 'min(22rem, 100%)' } as const

export function CardOverviewPage() {
  return (
    <ComponentPage
      name="Card"
      slug="card"
      description="Card groups the content of one subject in a box"
      status="Ready"
      source="src/components/molecules/Card"
      storybookId="molecules-card"
    >
      <p>Use it to group one subject. For one number with its context, use {c('StatCard')}.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="link" title="Link card">
          <p>
            With {c('to')} on the heading, the whole card is the link and lifts on hover. For a page outside the app, use{' '}
            {c('href')} instead.
          </p>
          <CodeExample imports={["import { Card } from './components/molecules/Card/Card.tsx'"]} name="LinkCard" code={`<Card>
  <Card.Body>
    <Card.Heading as="h3" to="/primitives/color">Primitives</Card.Heading>
    <Card.Description>Design tokens for color, spacing, and typography.</Card.Description>
  </Card.Body>
</Card>`}>
            <div style={box}>
              <Card>
                <Card.Body>
                  <Card.Heading as="h3" to="/primitives/color">Primitives</Card.Heading>
                  <Card.Description>Design tokens for color, spacing, and typography.</Card.Description>
                </Card.Body>
              </Card>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="header" title="With a header">
          <p>{c('Card.Header')} holds the title and one action. The body takes any content, like a list or a Table.</p>
          <CodeExample imports={["import { ArrowRight } from 'lucide-react'", "import { Button } from './components/atoms/Button/Button.tsx'", "import { Card } from './components/molecules/Card/Card.tsx'"]} name="HeaderCard" code={`<Card>
  <Card.Header>
    <Card.Heading as="h3">Recent transactions</Card.Heading>
    <Button size="sm" variant="ghost" trailingVisual={ArrowRight}>View all</Button>
  </Card.Header>
  <Card.Body>
    <Card.Description>Salary, rent and groceries.</Card.Description>
  </Card.Body>
</Card>`}>
            <div style={box}>
              <Card>
                <Card.Header>
                  <Card.Heading as="h3">Recent transactions</Card.Heading>
                  <Button size="sm" variant="ghost" trailingVisual={ArrowRight}>View all</Button>
                </Card.Header>
                <Card.Body>
                  <Card.Description>Salary, rent and groceries.</Card.Description>
                </Card.Body>
              </Card>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="disabled" title="Disabled">
          <p>For a subject that is not available yet. Say why, in the footer.</p>
          <CodeExample imports={["import { Card } from './components/molecules/Card/Card.tsx'"]} name="DisabledCard" code={`<Card disabled>
  <Card.Body>
    <Card.Heading as="h3">Reports</Card.Heading>
    <Card.Description>Monthly summaries of your accounts.</Card.Description>
  </Card.Body>
  <Card.Footer>Coming soon</Card.Footer>
</Card>`}>
            <div style={box}>
              <Card disabled>
                <Card.Body>
                  <Card.Heading as="h3">Reports</Card.Heading>
                  <Card.Description>Monthly summaries of your accounts.</Card.Description>
                </Card.Body>
                <Card.Footer>Coming soon</Card.Footer>
              </Card>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('disabled'), c('boolean'), c('false'), 'Card. Faded and not interactive.'],
            [c('to'), c('string'), '–', 'Heading. Makes the whole card a link, through the router.'],
            [c('href'), c('string'), '–', 'Heading. Makes the whole card a regular link, to a page outside the app.'],
            [c('as'), c("'h2' … 'h6'"), c('h2'), 'Heading. The level in the page.'],
            [c('src / darkSrc'), c('string'), '–', 'Image. One picture per theme.'],
          ]}
        />
        <p>The parts are {c('Card.Image')}, {c('Card.Header')}, {c('Card.Body')}, {c('Card.Heading')}, {c('Card.Description')} and {c('Card.Footer')}.</p>
      </DocsSection>
    </ComponentPage>
  )
}
