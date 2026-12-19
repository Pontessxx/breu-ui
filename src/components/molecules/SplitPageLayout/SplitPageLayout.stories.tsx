import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack } from '../../atoms/Stack/Stack.tsx'
import { LayoutBox } from '../../../pages/Components/LayoutBox.tsx'
import { SplitPageLayout } from './SplitPageLayout.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/SplitPageLayout',
  component: SplitPageLayout,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Behavior', 'as'),
    noControl('children', 'as'),
  ),
} satisfies Meta<typeof SplitPageLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <SplitPageLayout style={{ width: '36rem', minHeight: '9rem' }}>
      <SplitPageLayout.Pane aria-label="Sections" width="sm">
        <LayoutBox tall>Pane</LayoutBox>
      </SplitPageLayout.Pane>
      <SplitPageLayout.Content>
        <LayoutBox tall>Content</LayoutBox>
      </SplitPageLayout.Content>
    </SplitPageLayout>
  ),
}

export const PaneAtEnd: Story = {
  render: () => (
    <SplitPageLayout style={{ width: '36rem', minHeight: '9rem' }}>
      <SplitPageLayout.Content>
        <LayoutBox tall>Content</LayoutBox>
      </SplitPageLayout.Content>
      <SplitPageLayout.Pane aria-label="Details" width="sm">
        <LayoutBox tall>Pane</LayoutBox>
      </SplitPageLayout.Pane>
    </SplitPageLayout>
  ),
}

export const Resizable: Story = {
  render: () => (
    <SplitPageLayout style={{ width: '40rem', minHeight: '9rem' }}>
      <SplitPageLayout.Pane aria-label="Sections" resizable>
        <LayoutBox tall>Drag the edge</LayoutBox>
      </SplitPageLayout.Pane>
      <SplitPageLayout.Content>
        <LayoutBox tall>Content</LayoutBox>
      </SplitPageLayout.Content>
    </SplitPageLayout>
  ),
}

export const Narrow: Story = {
  render: () => (
    <SplitPageLayout style={{ width: '22rem' }}>
      <SplitPageLayout.Pane aria-label="Sections">
        <LayoutBox tall>Pane</LayoutBox>
      </SplitPageLayout.Pane>
      <SplitPageLayout.Content>
        <LayoutBox tall>Content</LayoutBox>
      </SplitPageLayout.Content>
    </SplitPageLayout>
  ),
}

/** For the card picture: the layout is wide enough not to stack, and scaled down to fit the frame. */
export const Cover: Story = {
  render: () => (
    <div style={{ width: '40rem', height: '10rem', margin: '-2.25rem -9rem', transform: 'scale(0.55)' }}>
      <SplitPageLayout style={{ height: '100%' }}>
        <SplitPageLayout.Pane aria-label="Sections" width="sm">
          <Stack gap="xs">
            <LayoutBox>Pane</LayoutBox>
            <LayoutBox>Pane</LayoutBox>
            <LayoutBox>Pane</LayoutBox>
          </Stack>
        </SplitPageLayout.Pane>
        <SplitPageLayout.Content>
          <Stack gap="xs">
            <LayoutBox tall>Content</LayoutBox>
            <LayoutBox>Content</LayoutBox>
          </Stack>
        </SplitPageLayout.Content>
      </SplitPageLayout>
    </div>
  ),
}
