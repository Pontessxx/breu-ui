import { Code } from '../../components/atoms/Code/Code.tsx'

export const c = (text: string) => <Code size="md">{text}</Code>

/** Os nove cenários, na ordem do menu. */
export const scenarios = [
  { slug: 'copy', title: 'Copy', summary: 'Copy something to the clipboard.' },
  { slug: 'create', title: 'Create', summary: 'Create a new thing.' },
  { slug: 'customize', title: 'Customize', summary: 'Change settings or appearance to suit a preference.' },
  { slug: 'delegate', title: 'Delegate', summary: 'Hand off work to a person or an automation.' },
  { slug: 'delete', title: 'Delete', summary: 'Remove a thing for good, or take it out of something.' },
  { slug: 'edit', title: 'Edit', summary: 'Change a thing that already exists.' },
  { slug: 'filter', title: 'Filter', summary: 'Narrow a collection down to the items that match.' },
  { slug: 'search', title: 'Search', summary: 'Find things that match some criteria.' },
  { slug: 'view', title: 'View', summary: 'Show or examine content in a format or perspective.' },
] as const

/** UI patterns que os cenários citam, pelo fim da rota em /patterns/. */
export const patterns = {
  'dates-numbers-currency': 'Dates, numbers and currency',
  'empty-states': 'Empty states',
  'errors-and-degraded-states': 'Errors and degraded states',
  forms: 'Forms',
  loading: 'Loading',
  'notification-messaging': 'Notification messaging',
  saving: 'Saving',
  'tables-and-lists': 'Tables and lists',
} as const
