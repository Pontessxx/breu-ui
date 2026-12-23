/**
 * Endereços que as páginas de documentação usam para apontar para fora do site.
 * Para outro endereço, defina `STORYBOOKURL` no ambiente (o `envPrefix` do vite.config.ts libera esse nome). O repositório fica aqui.
 */
export const STORYBOOK_URL: string = import.meta.env.STORYBOOKURL ?? 'http://localhost:6006'
export const REPO_URL = 'https://github.com/Pontessxx/breu-ui'
export const REPO_BRANCH = 'main'
