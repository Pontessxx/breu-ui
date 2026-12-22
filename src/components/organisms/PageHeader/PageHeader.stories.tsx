import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus, Wallet } from 'lucide-react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Label } from '../../atoms/Label/Label.tsx'
import { Stack } from '../../atoms/Stack/Stack.tsx'
import { UnderlineTabs } from '../../molecules/UnderlineTabs/UnderlineTabs.tsx'
import { PageHeader } from './PageHeader.tsx'
import { AccountHeader } from '../../../pages/Components/PageHeader/AccountHeader.tsx'
import accountSource from '../../../pages/Components/PageHeader/AccountHeader.tsx?raw'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
The top of a page: where the person is and what they can do. Use one at the top of each page.

**How it is filled:** write the parts you need as children. Only the title is required, and each part has its own place,
whatever the order.

**The parts**

- \`PageHeader.ParentLink\`: the way back, one level up.
- \`PageHeader.Context\`: a caption above the title, like a period.
- \`PageHeader.Title\`: the name of the page, with an icon before it and a status after it.
- \`PageHeader.Description\`: one or two sentences.
- \`PageHeader.Actions\`: what can be done with the whole page. At most one primary.
- \`PageHeader.Navigation\`: the views of the page, with \`UnderlineTabs\`.

**What you have to do**

- Have one \`h1\` per page. Where the page already has one, use \`as="h2"\` in the title.
- Keep the title the same as in the navigation.
- Do not use \`border\` together with \`PageHeader.Navigation\`, which has its own line.
`

const meta = {
  title: 'Organisms/PageHeader',
  component: PageHeader,
  subcomponents: {
    'PageHeader.Title': PageHeader.Title,
    'PageHeader.ParentLink': PageHeader.ParentLink,
    'PageHeader.Context': PageHeader.Context,
    'PageHeader.Description': PageHeader.Description,
    'PageHeader.Navigation': PageHeader.Navigation,
  },
  tags: ['autodocs'],
  parameters: { docs: { description: { component: description } } },
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'border'),
    noControl('children'),
  ),
  args: { children: null },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

/** The title, with a caption above and the actions beside. */
export const Default: Story = {
  render: (args) => (
    <PageHeader {...args}>
      <PageHeader.Context>December 2026</PageHeader.Context>
      <PageHeader.Title>Overview</PageHeader.Title>
      <PageHeader.Actions>
        <Button variant="primary" leadingVisual={Plus}>
          New entry
        </Button>
      </PageHeader.Actions>
    </PageHeader>
  ),
}

/**
 * The header of a record, like an account. The values come from the object: the status picks a `Label`, the date goes
 * through `Intl`, and the description only shows when there is one.
 */
export const FilledFromData: Story = {
  parameters: showFile(accountSource, true),
  render: () => <AccountHeader />,
}

/** `ParentLink` goes one level up. `leadingVisual` and `trailingVisual` go around the title, and `border` adds a line below. */
export const InsideAnotherPage: Story = {
  args: { border: true },
  render: (args) => (
    <PageHeader {...args}>
      <PageHeader.ParentLink to="/">Accounts</PageHeader.ParentLink>
      <PageHeader.Title size="md" leadingVisual={Wallet} trailingVisual={<Label variant="success">Active</Label>}>
        Checking account
      </PageHeader.Title>
      <PageHeader.Description>Everything that goes in and out of this account.</PageHeader.Description>
      <PageHeader.Actions>
        <Button>Export</Button>
      </PageHeader.Actions>
    </PageHeader>
  ),
}

/** `Navigation` holds the views of the page, each with its own address. */
export const WithViews: Story = {
  parameters: { route: '/transactions' },
  render: (args) => (
    <PageHeader {...args}>
      <PageHeader.Title size="md">Transactions</PageHeader.Title>
      <PageHeader.Navigation>
        <UnderlineTabs aria-label="Transaction views">
          <UnderlineTabs.Item to="/transactions">All</UnderlineTabs.Item>
          <UnderlineTabs.Item to="/pending">Pending</UnderlineTabs.Item>
          <UnderlineTabs.Item to="/archived">Archived</UnderlineTabs.Item>
        </UnderlineTabs>
      </PageHeader.Navigation>
    </PageHeader>
  ),
}

/** The `size` of the title: `lg` (the default), `md` and `sm`. It does not change the level, which is the job of `as`. */
export const TitleSizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="xl">
      <section>
        <PageHeader>
          <PageHeader.Title as="h2" size="lg">Large</PageHeader.Title>
        </PageHeader>
      </section>
      <section>
        <PageHeader>
          <PageHeader.Title as="h2" size="md">Medium</PageHeader.Title>
        </PageHeader>
      </section>
      <section>
        <PageHeader>
          <PageHeader.Title as="h2" size="sm">Small</PageHeader.Title>
        </PageHeader>
      </section>
    </Stack>
  ),
}

/** In little space, the actions go below the title. There is nothing to turn on. */
export const NarrowSpace: Story = {
  render: (args) => (
    <div style={{ maxWidth: '20rem' }}>
      <PageHeader {...args}>
        <PageHeader.ParentLink to="/">Accounts</PageHeader.ParentLink>
        <PageHeader.Title size="md">Checking account</PageHeader.Title>
        <PageHeader.Description>Everything that goes in and out of this account.</PageHeader.Description>
        <PageHeader.Actions>
          <Button>Export</Button>
          <Button variant="primary" leadingVisual={Plus}>
            New entry
          </Button>
        </PageHeader.Actions>
      </PageHeader>
    </div>
  ),
}
