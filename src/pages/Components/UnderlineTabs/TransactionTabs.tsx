import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { UnderlineTabs } from '../../../components/molecules/UnderlineTabs/UnderlineTabs.tsx'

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
    <UnderlineTabs aria-label="Transactions by type">
      {views.map((view) => (
        <UnderlineTabs.Item key={view.name} counter={view.items.length}>
          {view.name}
        </UnderlineTabs.Item>
      ))}
      {views.map((view) => (
        <UnderlineTabs.Panel key={view.name}>
          <Stack as="ul" gap="xs">
            {view.items.map((item) => (
              <Stack key={item.id} as="li" direction="horizontal" justify="space-between">
                <span>{item.name}</span>
                <span>{item.amount}</span>
              </Stack>
            ))}
          </Stack>
        </UnderlineTabs.Panel>
      ))}
    </UnderlineTabs>
  )
}
