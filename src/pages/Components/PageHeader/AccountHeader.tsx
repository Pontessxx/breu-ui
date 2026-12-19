import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { PageHeader } from '../../../components/organisms/PageHeader/PageHeader.tsx'

const account = {
  name: 'Savings account',
  description: 'The money set aside for the trip.',
  status: 'active',
  updated: '2026-12-18',
} as const

const STATUS = {
  active: <Label variant="success">Active</Label>,
  closed: <Label>Closed</Label>,
}

const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

export function AccountHeader() {
  return (
    <PageHeader>
      <PageHeader.ParentLink to="/components">Accounts</PageHeader.ParentLink>
      <PageHeader.Context>Updated on {date.format(new Date(account.updated))}</PageHeader.Context>
      <PageHeader.Title as="h2" size="md" trailingVisual={STATUS[account.status]}>
        {account.name}
      </PageHeader.Title>
      {account.description && (
        <PageHeader.Description>{account.description}</PageHeader.Description>
      )}
      <PageHeader.Actions>
        <Button>Edit</Button>
      </PageHeader.Actions>
    </PageHeader>
  )
}
