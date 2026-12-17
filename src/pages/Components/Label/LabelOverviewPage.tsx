import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Bookmark, CircleCheck, CircleX, Clock, HeartHandshake, Hourglass, LogOut, MessagesSquare, Puzzle, Send, Sparkles, UsersRound } from 'lucide-react'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'center' } as const

export function LabelOverviewPage() {
  return (
    <ComponentPage
      name="Label"
      slug="label"
      description="Label shows the category or the status of something"
      status="Experimental"
      source="src/components/atoms/Label"
      storybookId="atoms-label"
    >
      <p>Use it for short, fixed information. To remove or click it, use Token.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Variants">
          <p>The color helps, the text says it.</p>
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'"]} name="LabelDefault" code={`<Label>default</Label>
<Label variant="primary">primary</Label>
<Label variant="secondary">secondary</Label>
<Label variant="accent">accent</Label>
<Label variant="info">info</Label>
<Label variant="success">success</Label>
<Label variant="warning">warning</Label>
<Label variant="danger">danger</Label>`}>
            <div style={row}>
              <Label>default</Label>
              <Label variant="primary">primary</Label>
              <Label variant="secondary">secondary</Label>
              <Label variant="accent">accent</Label>
              <Label variant="info">info</Label>
              <Label variant="success">success</Label>
              <Label variant="warning">warning</Label>
              <Label variant="danger">danger</Label>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="size" title="Size">
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'"]} name="LabelSize" code={`<Label size="sm">sm</Label>
<Label size="md">md</Label>`}>
            <div style={row}>
              <Label size="sm">sm</Label>
              <Label size="md">md</Label>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="visual" title="With an icon">
          <CodeExample imports={["import { Clock, Sparkles } from 'lucide-react'", "import { Label } from './components/atoms/Label/Label.tsx'"]} name="LabelVisual" code={`<Label variant="warning" leadingVisual={Clock}>Pending</Label>
<Label variant="accent" leadingVisual={Sparkles}>Pro</Label>`}>
            <div style={row}>
              <Label variant="warning" leadingVisual={Clock}>Pending</Label>
              <Label variant="accent" leadingVisual={Sparkles}>Pro</Label>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="custom" title="Your colors">
          <p>
            {c('color')} paints the text and the icon, and makes a soft background from it. {c('bg')} sets the background,
            and {c('iconColor')} paints only the icon. Use Breu color tokens: they follow the theme.
          </p>
          <CodeExample imports={["import { CircleCheck, Send } from 'lucide-react'", "import { Label } from './components/atoms/Label/Label.tsx'"]} name="CustomLabels" code={`<Label color="var(--color-info)" leadingVisual={Send}>Applied</Label>
<Label variant="secondary" iconColor="var(--color-success)" leadingVisual={CircleCheck}>Verified</Label>`}>
            <div style={row}>
              <Label color="var(--color-info)" leadingVisual={Send}>Applied</Label>
              <Label variant="secondary" iconColor="var(--color-success)" leadingVisual={CircleCheck}>Verified</Label>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="jobs" title="Job application stages">
          <p>
            The tags of the job tracker. In progress, the stronger the teal, the further along the stage.
          </p>
          <CodeExample imports={["import { Bookmark, CircleCheck, CircleX, HeartHandshake, Hourglass, LogOut, MessagesSquare, Puzzle, UsersRound } from 'lucide-react'", "import { Label } from './components/atoms/Label/Label.tsx'"]} name="JobLabels" code={`<Label variant="warning" leadingVisual={Hourglass}>On hold</Label>
<Label bg="color-mix(in srgb, var(--color-accent) 12%, var(--color-bg))" color="var(--color-text)" leadingVisual={HeartHandshake}>Culture Test</Label>
<Label bg="color-mix(in srgb, var(--color-accent) 22%, var(--color-bg))" color="var(--color-text)" leadingVisual={Puzzle}>Logic Test</Label>
<Label bg="color-mix(in srgb, var(--color-accent) 34%, var(--color-bg))" color="var(--color-text)" leadingVisual={UsersRound}>Group Dynamic</Label>
<Label bg="var(--color-accent)" color="var(--color-on-accent)" leadingVisual={MessagesSquare}>Interview</Label>
<Label leadingVisual={Bookmark}>Talent pool</Label>
<Label bg="var(--color-violet-subtle)" color="var(--color-violet)" leadingVisual={LogOut}>Withdrawn</Label>
<Label variant="success" leadingVisual={CircleCheck}>Hired</Label>
<Label variant="danger" leadingVisual={CircleX}>Rejected</Label>`}>
            <div style={row}>
              <Label variant="warning" leadingVisual={Hourglass}>On hold</Label>
              <Label bg="color-mix(in srgb, var(--color-accent) 12%, var(--color-bg))" color="var(--color-text)" leadingVisual={HeartHandshake}>Culture Test</Label>
              <Label bg="color-mix(in srgb, var(--color-accent) 22%, var(--color-bg))" color="var(--color-text)" leadingVisual={Puzzle}>Logic Test</Label>
              <Label bg="color-mix(in srgb, var(--color-accent) 34%, var(--color-bg))" color="var(--color-text)" leadingVisual={UsersRound}>Group Dynamic</Label>
              <Label bg="var(--color-accent)" color="var(--color-on-accent)" leadingVisual={MessagesSquare}>Interview</Label>
              <Label leadingVisual={Bookmark}>Talent pool</Label>
              <Label bg="var(--color-violet-subtle)" color="var(--color-violet)" leadingVisual={LogOut}>Withdrawn</Label>
              <Label variant="success" leadingVisual={CircleCheck}>Hired</Label>
              <Label variant="danger" leadingVisual={CircleX}>Rejected</Label>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("variant"), c("'default' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'"), c("default"), "Color."],
            [c("size"), c("'sm' | 'md'"), c("md"), "1.25rem or 1.5rem high."],
            [c("color"), c("string"), "\u2013", "Text, icon and soft background."],
            [c("bg"), c("string"), "\u2013", "Background."],
            [c("iconColor"), c("string"), "\u2013", "Icon only."],
            [c("leadingVisual"), c("Icon component"), "\u2013", "Decorative icon."],
            [c("as"), c("ElementType"), c("span"), "The element."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
