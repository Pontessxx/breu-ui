import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { UnderlinePanels } from '../../../components/molecules/UnderlinePanels/UnderlinePanels.tsx'

const transactions = [
  { id: 1, name: 'Salary', type: 'income', amount: 'R$9,000' },
  { id: 2, name: 'Rent', type: 'expense', amount: 'R$2,400' },
  { id: 3, name: 'Groceries', type: 'expense', amount: 'R$650' },
]

// One view for each tab, with the items it shows.
const views = [
  { name: 'All', items: transactions },
  { name: 'Income', items: transactions.filter((item) => item.type === 'income') },
  { name: 'Expenses', items: transactions.filter((item) => item.type === 'expense') },
]

export function TransactionTabs() {
  return (
    <UnderlinePanels aria-label="Transactions by type">
      {views.map((view) => (
        <UnderlinePanels.Tab key={view.name} counter={view.items.length}>
          {view.name}
        </UnderlinePanels.Tab>
      ))}
      {views.map((view) => (
        <UnderlinePanels.Panel key={view.name}>
          <Stack as="ul" gap="xs">
            {view.items.map((item) => (
              <Stack key={item.id} as="li" direction="horizontal" justify="space-between">
                <span>{item.name}</span>
                <span>{item.amount}</span>
              </Stack>
            ))}
          </Stack>
        </UnderlinePanels.Panel>
      ))}
    </UnderlinePanels>
  )
}
