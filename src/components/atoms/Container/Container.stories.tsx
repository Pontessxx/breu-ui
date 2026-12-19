import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutBox } from '../../../pages/Components/LayoutBox.tsx'
import { Container } from './Container.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Atoms/Container',
  component: Container,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Appearance', 'width'),
    inCategory('Behavior', 'as'),
    noControl('as'),
  ),
} satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div style={{ width: '20rem', border: 'var(--line-width) solid var(--color-border)', paddingBlock: '1rem' }}>
      <Container {...args}>
        <LayoutBox tall>Content</LayoutBox>
      </Container>
    </div>
  ),
}
