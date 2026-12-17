import type { Meta, StoryObj } from '@storybook/react-vite'
import { LayoutBox } from '../../../pages/Components/LayoutBox.tsx'
import { Container } from './Container.tsx'

const meta = { title: 'Atoms/Container', component: Container, tags: ['autodocs'] } satisfies Meta<typeof Container>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div style={{ width: '20rem', border: 'var(--line-width) solid var(--color-border)', paddingBlock: '1rem' }}>
      <Container>
        <LayoutBox tall>Content</LayoutBox>
      </Container>
    </div>
  ),
}
