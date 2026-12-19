import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks'
import { useEffect, useState, type PropsWithChildren } from 'react'
import { breuDark, breuLight } from './breuThemes.ts'

/** Os temas do seletor da barra (ver `preview.tsx`). O nome é o próprio valor de `data-theme`. */
const THEMES = ['light', 'dark']

const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light'

type GlobalsEvent = { globals?: Record<string, unknown> }

type PreviewWindow = {
  __STORYBOOK_PREVIEW__?: { storyStoreValue?: { userGlobals?: { get?: () => Record<string, unknown> } } }
}

/** Os globals que o Storybook já aplicou antes de a página montar, como `?globals=theme:light` na URL. */
const currentGlobals = () => (window as PreviewWindow).__STORYBOOK_PREVIEW__?.storyStoreValue?.userGlobals?.get?.()

/**
 * A página de Docs tem as cores próprias do Storybook, que não seguem o `data-theme` que o decorator aplica.
 * Aqui o container acompanha esse atributo e troca o tema do Storybook junto, com as cores do Breu (`breuThemes.ts`).
 *
 * Páginas só de MDX, como a Welcome, não têm story, então o decorator nunca roda nelas. Por isso o container também
 * escuta o seletor de tema da barra e aplica o `data-theme` por conta própria. Sem escolha ainda, vale o escuro.
 */
export function ThemedDocsContainer({ children, ...props }: PropsWithChildren<DocsContainerProps>) {
  const [dark, setDark] = useState(isDark)
  const { channel } = props.context

  useEffect(() => {
    const root = document.documentElement
    // O observador vem antes de aplicar o tema, para pegar a própria mudança.
    const observer = new MutationObserver(() => setDark(isDark()))
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })

    if (!root.hasAttribute('data-theme')) root.setAttribute('data-theme', 'dark')
    const apply = ({ globals }: GlobalsEvent) => {
      const theme = String(globals?.theme)
      if (THEMES.includes(theme)) root.setAttribute('data-theme', theme)
    }
    apply({ globals: currentGlobals() })
    channel.on('setGlobals', apply)
    channel.on('globalsUpdated', apply)

    return () => {
      channel.off('setGlobals', apply)
      channel.off('globalsUpdated', apply)
      observer.disconnect()
    }
  }, [channel])

  return (
    <DocsContainer {...props} theme={dark ? breuDark : breuLight}>
      {children}
    </DocsContainer>
  )
}
