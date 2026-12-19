import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FormControl } from '../FormControl/FormControl.tsx'
import { TextInputWithTokens, type TextInputToken } from './TextInputWithTokens.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/TextInputWithTokens',
  component: TextInputWithTokens,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Accessibility', 'aria-label'),
    inCategory('Content', 'tokens'),
    inCategory('Appearance', 'hideTokenRemoveButtons', 'controlSize', 'preventTokenWrapping', 'maxHeight', 'visibleTokenCount'),
    inCategory('State', 'validationStatus'),
    inCategory('Behavior', 'onTokenRemove'),
    noControl('tokens', 'onTokenRemove'),
  ),
  args: { 'aria-label': 'Tags', tokens: [], onTokenRemove: () => {} },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: '20rem' }}><Story /></div>],
} satisfies Meta<typeof TextInputWithTokens>

export default meta
type Story = StoryObj<typeof meta>

const WORDS = ['react', 'css', 'design', 'tokens', 'forms', 'a11y', 'docs']

function Removable({ initial = 2, ...props }: { initial?: number } & Partial<React.ComponentProps<typeof TextInputWithTokens>>) {
  const [tokens, setTokens] = useState<TextInputToken[]>(WORDS.slice(0, initial).map((text, id) => ({ id, text })))
  return <TextInputWithTokens {...props} tokens={tokens} onTokenRemove={(id) => setTokens(tokens.filter((token) => token.id !== id))} />
}

export const Default: Story = { render: (args) => <Removable {...args} /> }
export const Empty: Story = { render: (args) => <Removable {...args} initial={0} placeholder="Add a tag" /> }
export const PreventWrapping: Story = { render: (args) => <Removable {...args} initial={7} preventTokenWrapping /> }
export const MaxHeight: Story = { render: (args) => <Removable {...args} initial={7} maxHeight="4rem" /> }
export const TruncatedList: Story = { render: (args) => <Removable {...args} initial={7} visibleTokenCount={3} /> }
export const HiddenRemoveButtons: Story = { render: (args) => <Removable {...args} hideTokenRemoveButtons /> }
export const Invalid: Story = { render: (args) => <Removable {...args} validationStatus="error" /> }
export const Success: Story = { render: (args) => <Removable {...args} validationStatus="success" /> }
export const Disabled: Story = { render: (args) => <Removable {...args} disabled /> }

export const InFormControl: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <FormControl>
      <FormControl.Label>Tags</FormControl.Label>
      <Removable {...args} />
      <FormControl.Caption>Press Backspace to remove the last tag.</FormControl.Caption>
    </FormControl>
  ),
}
