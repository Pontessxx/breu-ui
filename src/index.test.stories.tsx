import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import * as library from './index.ts'
import { documentedComponents } from './pages/Components/components.ts'
import { hooks } from './pages/Hooks/hooks.ts'

const meta = {
  title: 'Tests/Library',
  render: () => <></>,
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

// Nomes que existem só para o site de docs ou como peça interna: o pacote não os exporta.
const internalParts = [
  'FieldGroup',
  'DocsTable',
  'DocsSection',
  'DocsPage',
  'Sidebar',
  'Header',
  'Hero',
  'OnThisPage',
  'AppLayout',
  'ComponentPage',
  'CodeExample',
  'DoDont',
  'TokenTable',
  'SizeTable',
  'ScaleTable',
  'ContrastTable',
  'AnatomyDiagram',
  'TokenAnatomy',
  'ViewportDiagram',
  'Wireframe',
  'SampleChart',
  'ShowcaseItem',
  'TextSample',
  'DocsExample',
  'Logo',
  'Code',
  'CodeBlock',
  'ThemeToggle',
  'useAnchoredPosition',
  'useOverlayBehavior',
  'useSlidingThumb',
]

const missingFrom = (names: string[]) => names.filter((name) => !(name in library))

/** Every component with a docs page is a named export of the package. */
export const ExportsEveryDocumentedComponent: Story = {
  play: async () => {
    await expect(missingFrom(documentedComponents.map((item) => item.name))).toEqual([])
  },
}

/** Every hook with a docs page is a named export of the package. */
export const ExportsEveryDocumentedHook: Story = {
  play: async () => {
    await expect(missingFrom(hooks.map((hook) => hook.name))).toEqual([])
  },
}

/** The theme API and the toast provider are exported, so an app can start and switch the theme. */
export const ExportsTheThemeAndToastApi: Story = {
  play: async () => {
    for (const name of ['initTheme', 'setTheme', 'getTheme', 'subscribeTheme', 'useTheme', 'ToastProvider']) {
      await expect(typeof (library as Record<string, unknown>)[name]).toBe('function')
    }
  },
}

/** Docs-only components and internal hooks stay out of the package. */
export const KeepsInternalPartsOut: Story = {
  play: async () => {
    await expect(internalParts.filter((name) => name in library)).toEqual([])
  },
}

/** The only lowercase functions in the package are the hooks and the theme API: no internal helper leaks out. */
export const ExportsNoHelperFunctions: Story = {
  play: async () => {
    const allowed = new Set<string>([...hooks.map((hook) => hook.name), 'initTheme', 'setTheme', 'getTheme', 'subscribeTheme'])
    const helpers = Object.entries(library)
      .filter(([name, value]) => /^[a-z]/.test(name) && typeof value === 'function' && !allowed.has(name))
      .map(([name]) => name)
    await expect(helpers).toEqual([])
  },
}
