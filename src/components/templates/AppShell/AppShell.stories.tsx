import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShellExample } from '../../../pages/Components/AppShell/AppShellExample.tsx'
import exampleSource from '../../../pages/Components/AppShell/AppShellExample.tsx?raw'
import { AppShellRoutes } from '../../../pages/Components/AppShell/AppShellRoutes.tsx'
import routesSource from '../../../pages/Components/AppShell/AppShellRoutes.tsx?raw'
import { ScreenPreview } from '../../../pages/Components/AppShell/ScreenPreview.tsx'
import { AppShell } from './AppShell.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
The frame of an app: header, navigation and content. Use one per app. The navigation changes shape with the width of the
screen, and your pages stay the same.

**How it is filled:** keep the destinations in an array and turn each one into an \`AppShell.NavItem\` with \`map\`. The
current page goes inside \`AppShell.Main\`.

**The parts**

- \`AppShell.Header\`: the name of the app and the actions that are always there.
- \`AppShell.Search\`: the search of the header. A field on wide screens, and an icon that opens it on a phone.
- \`AppShell.Nav\`: holds the destinations and the main action.
- \`AppShell.NavItem\`: a destination. Put the most used first.
- \`AppShell.NavAction\`: the main action of the app, like adding an entry. At most one.
- \`AppShell.Main\`: the content of the page.

**What you have to do**

- Wrap the app in a React Router router: the destinations are links.
- Use short names, one word when possible: they have to fit under the icon on a phone.
- Do not add a second \`main\` inside it.
- Move focus to the new page, or announce it, after navigating.
`

const meta = {
  title: 'Templates/AppShell',
  component: AppShell,
  subcomponents: {
    'AppShell.Search': AppShell.Search,
    'AppShell.Nav': AppShell.Nav,
    'AppShell.NavItem': AppShell.NavItem,
    'AppShell.NavAction': AppShell.NavAction,
  },
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    noControl('children'),
  ),
  parameters: { docs: { description: { component: description } } },
} satisfies Meta<typeof AppShell>

export default meta
type Story = StoryObj

// O AppShell ocupa a tela inteira e muda com a largura dela. Na página Docs ele aparece em janelas próprias
// (`ScreenPreview`), que abrem estes dois stories. Eles ficam fora da Docs, e as janelas ficam fora dos testes.

/** The whole app. Change the width with the viewport button of the toolbar. */
export const Default: Story = {
  name: 'Full screen',
  tags: ['!autodocs'],
  parameters: { ...showFile(exampleSource), layout: 'fullscreen', route: '/examples/appshell' },
  render: () => <AppShellExample />,
}

/** The app with React Router, one page for each destination. */
export const FullScreenRoutes: Story = {
  name: 'Full screen, with routes',
  tags: ['!autodocs'],
  parameters: { ...showFile(routesSource), layout: 'fullscreen' },
  render: () => <AppShellRoutes />,
}

/** From 64rem: a sidebar of 15rem, with the main action on top. */
export const Desktop: Story = {
  tags: ['!test'],
  parameters: showFile(exampleSource),
  render: () => <ScreenPreview width={1200} height={700} title="AppShell on a desktop" />,
}

/** From 48rem: a rail of 4rem with icons only. The name shows in a tooltip. */
export const Tablet: Story = {
  tags: ['!test'],
  parameters: showFile(exampleSource),
  render: () => <ScreenPreview width={800} height={600} title="AppShell on a tablet" />,
}

/**
 * Below 48rem: a bottom bar with up to 5 places, the main action in the center. The destinations that do not fit go into
 * "More".
 */
export const Phone: Story = {
  tags: ['!test'],
  parameters: showFile(exampleSource),
  render: () => <ScreenPreview width={390} height={700} title="AppShell on a phone" />,
}

/**
 * How to fill it with your pages. The destinations are an array, and `map` makes the items. The shell is the layout of
 * the routes: `Outlet` shows the page of the current address. Click the destinations to see it.
 */
export const FilledFromRoutes: Story = {
  tags: ['!test'],
  parameters: showFile(routesSource, true),
  render: () => <ScreenPreview width={1200} height={500} title="AppShell with routes" story="full-screen-routes" />,
}
