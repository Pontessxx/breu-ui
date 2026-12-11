import { useMemo } from 'react'

export type ThemeValues = Record<'light' | 'dark', Record<string, string>>

/**
 * Valor final de cada token nos dois temas, independente do tema ativo.
 * Usa um elemento temporário com data-theme, então vale o que está no CSS.
 */
export function useThemeValues(names: string[]): ThemeValues {
  const key = names.join()

  return useMemo(() => {
    const read = (theme: 'light' | 'dark') => {
      const element = document.createElement('div')
      element.dataset.theme = theme
      element.style.display = 'none'
      document.body.append(element)
      const styles = getComputedStyle(element)
      const values = Object.fromEntries(key.split(',').map((name) => [name, styles.getPropertyValue(name).trim()]))
      element.remove()
      return values
    }
    return { light: read('light'), dark: read('dark') }
  }, [key])
}
