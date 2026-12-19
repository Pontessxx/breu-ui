import { addons } from 'storybook/manager-api'
import { breuDark, breuLight } from './breuThemes.ts'

// O menu e as barras do Storybook com as cores e a marca do Breu. Escuro é o padrão, como no `preview.tsx`.
addons.setConfig({ theme: breuDark })

// O seletor de tema da barra troca também o menu, e não só a página.
addons.register('breu/theme', (api) => {
  const follow = ({ globals }: { globals?: Record<string, unknown> }) =>
    api.setOptions({ theme: globals?.theme === 'light' ? breuLight : breuDark })
  api.on('setGlobals', follow)
  api.on('globalsUpdated', follow)
})

// O nome na aba do navegador. O Storybook escreve "Button - Docs ⋅ Storybook" e não tem opção para trocar o final.
const brandTitle = () => {
  const title = document.title.replace(/Storybook$/, 'Breu').replace(/^(.+) - \1 ⋅/, '$1 ⋅')
  if (title !== document.title) document.title = title
}
new MutationObserver(brandTitle).observe(document.head, { childList: true, subtree: true, characterData: true })
brandTitle()
