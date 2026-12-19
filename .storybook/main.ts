import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes', '@storybook/addon-vitest'],
  framework: '@storybook/react-vite',
  // Só o `favicon.svg`, a pantera.
  staticDirs: ['./static'],
  core: { disableTelemetry: true },
  // O "Get started" do Storybook não faz parte da documentação.
  features: { sidebarOnboardingChecklist: false },
  // A ordem da barra lateral. No Storybook 11 ela fica aqui: o `options.storySort` do preview não é mais lido.
  storySorts: [
    {
      order: [
        'Welcome',
        'Foundations',
        ['Colors', 'Typography', 'Spacing', 'Shape', 'Sizes', 'Icons'],
        'Atoms',
        'Molecules',
        'Organisms',
        'Templates',
        // Mesma ordem do menu do site de documentação.
        'Pages',
        [
          'Home',
          'Component status',
          'Foundations',
          'React',
          'Primitives',
          'Components',
          ['Overview', '*', ['Overview', 'Guidelines', 'Accessibility']],
          'UI Patterns',
          'Scenario Patterns',
          'Hooks',
          ['Overview'],
        ],
        // As stories que só testam o comportamento, fora da documentação de cada componente.
        'Tests',
      ],
    },
  ],
}

export default config
