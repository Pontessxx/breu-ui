import { Stack } from '../../../components/atoms/Stack/Stack.tsx'

const accounts = [
  { id: 1, name: 'Checking', balance: 'R$4,250' },
  { id: 2, name: 'Savings', balance: 'R$12,800' },
  { id: 3, name: 'Wallet', balance: 'R$180' },
]

export function AccountList() {
  return (
    <Stack as="ul" gap="sm" aria-label="Accounts">
      {accounts.map((account) => (
        <Stack key={account.id} as="li" direction="horizontal" justify="space-between">
          <span>{account.name}</span>
          <strong>{account.balance}</strong>
        </Stack>
      ))}
    </Stack>
  )
}
