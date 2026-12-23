import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { rewriteDeclaration } from '../../scripts/rewriteDeclarations.mjs'

const meta = {
  title: 'Tests/Library/Declarations',
  render: () => <></>,
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** `.tsx` specifiers become `.js`: the package has no `.tsx` files for a consumer to open. */
export const RewritesTsxSpecifiers: Story = {
  play: async () => {
    await expect(rewriteDeclaration(`import { Button } from '../Button/Button.tsx';`)).toBe(
      `import { Button } from '../Button/Button.js';`,
    )
  },
}

/** `export ... from` and dynamic `import()` are rewritten too. */
export const RewritesExportFromAndDynamicImport: Story = {
  play: async () => {
    await expect(rewriteDeclaration(`export * from './useToast.ts';`)).toBe(`export * from './useToast.js';`)
    await expect(rewriteDeclaration(`type X = import('./X.tsx').Props;`)).toBe(`type X = import('./X.js').Props;`)
  },
}

/** The styles ship in `styles.css`, so the `.scss` side-effect import goes away. */
export const RemovesStyleImports: Story = {
  play: async () => {
    await expect(rewriteDeclaration(`import './Button.scss';\nexport declare const a: number;`)).toBe(
      `export declare const a: number;`,
    )
  },
}

/** Package specifiers and specifiers that already end in `.js` are not touched. */
export const LeavesPackageSpecifiersAlone: Story = {
  play: async () => {
    const source = `import type { ReactNode } from 'react';\nimport { Plus } from 'lucide-react';\nexport * from './a.js';`
    await expect(rewriteDeclaration(source)).toBe(source)
  },
}
