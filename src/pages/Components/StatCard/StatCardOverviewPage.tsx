import { ArrowDownLeft, ArrowUpRight, Calendar, Minus, Receipt, TrendingUp, Wallet } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { StatCard } from '../../../components/molecules/StatCard/StatCard.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const full = { width: '100%' } as const
const one = { width: 'min(16rem, 100%)' } as const

export function StatCardOverviewPage() {
  return (
    <ComponentPage
      name="StatCard"
      slug="statcard"
      description="StatCard shows one number with its context"
      status="Experimental"
      source="src/components/molecules/StatCard"
      storybookId="molecules-statcard"
    >
      <p>Use it for the few numbers people look at first, above the detail.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample imports={["import { Wallet } from 'lucide-react'", "import { StatCard } from './components/molecules/StatCard/StatCard.tsx'"]} name="DefaultStatCard" code={`<StatCard>
  <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
  <StatCard.Value>R$18,420</StatCard.Value>
  <StatCard.Delta trend="up" value="+12.4%">vs. November</StatCard.Delta>
</StatCard>`}>
            <div style={one}>
              <StatCard>
                <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
                <StatCard.Value>R$18,420</StatCard.Value>
                <StatCard.Delta trend="up" value="+12.4%">vs. November</StatCard.Delta>
              </StatCard>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="group" title="Group">
          <p>{c('StatCard.Group')} puts them side by side, and wraps when there is no room.</p>
          <CodeExample imports={["import { ArrowDownLeft, ArrowUpRight, Calendar, Receipt, Wallet } from 'lucide-react'", "import { StatCard } from './components/molecules/StatCard/StatCard.tsx'"]} name="Summary" code={`<StatCard.Group>
  <StatCard>
    <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
    <StatCard.Value>R$18,420</StatCard.Value>
    <StatCard.Delta trend="up" value="+12.4%">vs. November</StatCard.Delta>
  </StatCard>
  <StatCard>
    <StatCard.Label icon={ArrowDownLeft}>Income</StatCard.Label>
    <StatCard.Value>R$9,800</StatCard.Value>
    <StatCard.Delta trend="up" value="+4.1%">vs. November</StatCard.Delta>
  </StatCard>
  <StatCard>
    <StatCard.Label icon={ArrowUpRight}>Expenses</StatCard.Label>
    <StatCard.Value>R$6,215</StatCard.Value>
    <StatCard.Delta trend="down" tone="success" value="−3.2%">vs. November</StatCard.Delta>
  </StatCard>
  <StatCard>
    <StatCard.Label icon={Receipt}>Open bills</StatCard.Label>
    <StatCard.Value>5</StatCard.Value>
    <StatCard.Delta icon={Calendar} value="2">due this week</StatCard.Delta>
  </StatCard>
</StatCard.Group>`}>
            <div style={full}>
              <StatCard.Group>
                <StatCard>
                  <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
                  <StatCard.Value>R$18,420</StatCard.Value>
                  <StatCard.Delta trend="up" value="+12.4%">vs. November</StatCard.Delta>
                </StatCard>
                <StatCard>
                  <StatCard.Label icon={ArrowDownLeft}>Income</StatCard.Label>
                  <StatCard.Value>R$9,800</StatCard.Value>
                  <StatCard.Delta trend="up" value="+4.1%">vs. November</StatCard.Delta>
                </StatCard>
                <StatCard>
                  <StatCard.Label icon={ArrowUpRight}>Expenses</StatCard.Label>
                  <StatCard.Value>R$6,215</StatCard.Value>
                  <StatCard.Delta trend="down" tone="success" value="−3.2%">vs. November</StatCard.Delta>
                </StatCard>
                <StatCard>
                  <StatCard.Label icon={Receipt}>Open bills</StatCard.Label>
                  <StatCard.Value>5</StatCard.Value>
                  <StatCard.Delta icon={Calendar} value="2">due this week</StatCard.Delta>
                </StatCard>
              </StatCard.Group>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="trend" title="Trend and tone">
          <p>{c('trend')} draws the arrow. {c('tone')} says if it is good or bad: a falling expense is good.</p>
          <CodeExample imports={["import { Minus, TrendingUp } from 'lucide-react'", "import { StatCard } from './components/molecules/StatCard/StatCard.tsx'"]} name="Trends" code={`<StatCard.Group>
  <StatCard>
    <StatCard.Label icon={TrendingUp}>Good rise</StatCard.Label>
    <StatCard.Value>R$9,800</StatCard.Value>
    <StatCard.Delta trend="up" value="+4%">income</StatCard.Delta>
  </StatCard>
  <StatCard>
    <StatCard.Label icon={TrendingUp}>Bad rise</StatCard.Label>
    <StatCard.Value>R$6,900</StatCard.Value>
    <StatCard.Delta trend="up" tone="danger" value="+11%">expenses</StatCard.Delta>
  </StatCard>
  <StatCard>
    <StatCard.Label icon={Minus}>Stable</StatCard.Label>
    <StatCard.Value>R$120</StatCard.Value>
    <StatCard.Delta trend="flat" value="0%">internet</StatCard.Delta>
  </StatCard>
</StatCard.Group>`}>
            <div style={full}>
              <StatCard.Group>
                <StatCard>
                  <StatCard.Label icon={TrendingUp}>Good rise</StatCard.Label>
                  <StatCard.Value>R$9,800</StatCard.Value>
                  <StatCard.Delta trend="up" value="+4%">income</StatCard.Delta>
                </StatCard>
                <StatCard>
                  <StatCard.Label icon={TrendingUp}>Bad rise</StatCard.Label>
                  <StatCard.Value>R$6,900</StatCard.Value>
                  <StatCard.Delta trend="up" tone="danger" value="+11%">expenses</StatCard.Delta>
                </StatCard>
                <StatCard>
                  <StatCard.Label icon={Minus}>Stable</StatCard.Label>
                  <StatCard.Value>R$120</StatCard.Value>
                  <StatCard.Delta trend="flat" value="0%">internet</StatCard.Delta>
                </StatCard>
              </StatCard.Group>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="loading" title="Loading">
          <p>{c('loading')} holds the place while the data comes.</p>
          <CodeExample imports={["import { StatCard } from './components/molecules/StatCard/StatCard.tsx'"]} name="LoadingStatCard" code={`<StatCard loading>
  <StatCard.Label>Current balance</StatCard.Label>
</StatCard>`}>
            <div style={full}>
              <StatCard loading>
                <StatCard.Label>Current balance</StatCard.Label>
              </StatCard>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("loading"), c("boolean"), c('false'), "StatCard. Placeholder."],
            [c("icon"), c("Icon component"), '–', "Label and Delta."],
            [c("trend"), c("'up' | 'down' | 'flat'"), '–', "Delta. The arrow."],
            [c("tone"), c("'success' | 'danger' | 'neutral'"), 'By trend', "Delta. The color."],
            [c("value"), c("string"), '–', "Delta. The change."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
