import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks'
import { useEffect, useState, type PropsWithChildren } from 'react'
import { breuDark, breuLight } from './breuThemes.ts'

const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark'

/**
 * A página de Docs tem as cores próprias do Storybook, que não seguem o `data-theme` que o decorator aplica.
 * Aqui o container acompanha esse atributo e troca o tema do Storybook junto, com as cores do Breu (`breuThemes.ts`).
 */
export function ThemedDocsContainer({ children, ...props }: PropsWithChildren<DocsContainerProps>) {
  const [dark, setDark] = useState(isDark)

  useEffect(() => {
    const observer = new MutationObserver(() => setDark(isDark()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  return (
    <DocsContainer {...props} theme={dark ? breuDark : breuLight}>
      {children}
    </DocsContainer>
  )
}
