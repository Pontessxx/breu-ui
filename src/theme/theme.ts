export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'breu-theme'

/** A fonte da verdade é o atributo no <html>, como nos tokens. */
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/** Escolha salva ou, sem ela, o tema do sistema. Chame uma vez ao iniciar o app. */
export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.dataset.theme = saved === 'light' || saved === 'dark' ? saved : system
}

/** Avisa quando o atributo muda, venha a mudança de onde vier. */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

/**
 * Troca o tema com um esmaecimento só na página inteira (View Transitions),
 * com as transições dos componentes desligadas enquanto isso.
 */
export function setTheme(theme: Theme) {
  const root = document.documentElement
  const apply = () => {
    root.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }

  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }

  root.classList.add('theme-switching')
  document
    .startViewTransition(apply)
    .finished.finally(() => root.classList.remove('theme-switching'))
}
