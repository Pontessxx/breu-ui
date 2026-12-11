import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from '../../atoms/TextField/TextField.tsx'
import { FormControl } from './FormControl.tsx'

const meta = { title: 'Molecules/FormControl', component: FormControl } satisfies Meta<typeof FormControl>

export default meta
type Story = StoryObj<typeof meta>

const field = (props: object) => <TextField {...props} />

export const Default: Story = {
  args: { label: 'Project name', caption: 'This will be publicly visible', children: field },
}
export const Required: Story = {
  args: { label: 'Name', required: true, caption: 'This will be publicly visible', children: field },
}
export const WithError: Story = {
  args: {
    label: 'Name',
    required: true,
    validation: { variant: 'danger', message: 'Names may not contain symbols' },
    children: (props) => <TextField {...props} defaultValue="Mona L!$a" />,
  },
}
