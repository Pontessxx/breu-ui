import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutBox } from '../../../pages/Components/LayoutBox.tsx'
import { Stack } from './Stack.tsx'
import { AccountList } from '../../../pages/Components/Stack/AccountList.tsx'
import accountSource from '../../../pages/Components/Stack/AccountList.tsx?raw'
import { argTypes, choices, inCategory, noControl } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
Lays out its children in a column or a row, with the same space between them. Use it for the space between things, instead
of margins.

**How it is filled:** anything you put inside is an item. Put one \`Stack\` inside another for rows in a column. You only
need \`Stack.Item\` when a child grows or must not shrink.

**What you have to do**

- Pick the \`gap\` by how related the items are: closer means related.
- When the items are a list, use \`as="ul"\` and \`as="li"\`.
- Keep the visual order equal to the order in the code, which is the reading order.
- For records with columns, use a \`Table\`.
`

const meta = {
  title: 'Atoms/Stack',
  component: Stack,
  subcomponents: { 'Stack.Item': Stack.Item },
  tags: ['autodocs'],
  parameters: { docs: { description: { component: description } } },
  argTypes: argTypes(
    inCategory('Appearance', 'direction', 'gap', 'padding', 'align', 'justify', 'wrap'),
    inCategory('Behavior', 'as'),
    choices('direction', 'vertical', 'horizontal'),
    noControl('as'),
  ),
} satisfies Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

/** A column, with 1rem between the items. Change `direction`, `gap` and the others in the table above. */
export const Default: Story = {
  render: (args) => (
    <Stack {...args}>
      <LayoutBox>1</LayoutBox>
      <LayoutBox>2</LayoutBox>
      <LayoutBox>3</LayoutBox>
    </Stack>
  ),
}

/** The items side by side. */
export const Horizontal: Story = {
  args: { direction: 'horizontal', gap: 'xs' },
  render: (args) => (
    <Stack {...args}>
      <LayoutBox>1</LayoutBox>
      <LayoutBox>2</LayoutBox>
      <LayoutBox>3</LayoutBox>
    </Stack>
  ),
}

/** A list from an array. The outer `Stack` is the `ul`, and `map` makes one `li` for each item, which is a row. */
export const FilledFromData: Story = {
  parameters: showFile(accountSource, true),
  render: () => <AccountList />,
}

/** Rows inside a column, each with its own `gap`. */
export const Nested: Story = {
  args: { gap: 'xs' },
  render: (args) => (
    <Stack {...args}>
      <Stack direction="horizontal" gap="xs">
        <LayoutBox tall>1</LayoutBox>
        <LayoutBox tall>2</LayoutBox>
        <LayoutBox tall>3</LayoutBox>
      </Stack>
      <LayoutBox>4</LayoutBox>
      <Stack direction="horizontal" gap="xs">
        <LayoutBox>5</LayoutBox>
        <LayoutBox>6</LayoutBox>
      </Stack>
    </Stack>
  ),
}

/** `Stack.Item` with `grow` takes the room that is left. With `shrink={false}`, it keeps the size of its content. */
export const GrowingItems: Story = {
  args: { direction: 'horizontal', gap: 'sm' },
  render: (args) => (
    <Stack {...args}>
      <Stack.Item grow>
        <LayoutBox>grows</LayoutBox>
      </Stack.Item>
      <Stack.Item shrink={false}>
        <LayoutBox>fits</LayoutBox>
      </Stack.Item>
    </Stack>
  ),
}

/** `direction` takes one value for each screen width, from the phone up. This one is a column, and a row from 48rem. */
export const Responsive: Story = {
  args: { direction: { base: 'vertical', md: 'horizontal' }, gap: 'sm' },
  render: (args) => (
    <Stack {...args}>
      <LayoutBox>1</LayoutBox>
      <LayoutBox>2</LayoutBox>
      <LayoutBox>3</LayoutBox>
    </Stack>
  ),
}

/** The values of `gap`, on the spacing scale of the DS. `padding` takes the same ones. */
export const Gaps: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack gap="lg">
      {(['none', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map((gap) => (
        <Stack key={gap} direction="horizontal" gap={gap}>
          <LayoutBox>{gap}</LayoutBox>
          <LayoutBox>{gap}</LayoutBox>
        </Stack>
      ))}
    </Stack>
  ),
}

/** `justify` places the items along the stack: here, one at each end. `align` places them across it: here, in the middle. */
export const Alignment: Story = {
  args: { direction: 'horizontal', justify: 'space-between', align: 'center' },
  render: (args) => (
    <Stack {...args}>
      <Stack.Item>
        <LayoutBox tall>start</LayoutBox>
      </Stack.Item>
      <Stack.Item>
        <LayoutBox>end</LayoutBox>
      </Stack.Item>
    </Stack>
  ),
}

/** With `wrap`, the items that do not fit go to the next line, with the same space between the lines. */
export const Wrapping: Story = {
  args: { direction: 'horizontal', gap: 'xs', wrap: true },
  render: (args) => (
    <div style={{ maxWidth: '20rem' }}>
      <Stack {...args}>
        {['Housing', 'Food', 'Transport', 'Health', 'Leisure', 'Education'].map((name) => (
          <Stack.Item key={name} style={{ width: '6rem' }}>
            <LayoutBox>{name}</LayoutBox>
          </Stack.Item>
        ))}
      </Stack>
    </div>
  ),
}
