import { composeStories } from '@storybook/react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

// Só no desenvolvimento: uma página que mostra um componente sozinho, para tirar a foto dele.
// A foto é tirada por `scripts/component-shots.mjs`, que abre /__shots/<slug>?theme=light|dark.
const stories = import.meta.glob('../components/**/*.stories.tsx')

type Setup = {
  /** Qual story mostrar. O padrão é `Default` (ou `Primary`). */
  story?: string
  /** Props extras do story. */
  args?: Record<string, unknown>
  /** Um clique no primeiro elemento que bate, para mostrar a lista aberta. */
  click?: string
  /** Pressiona uma tecla no primeiro elemento que bate (para abrir listas por teclado). */
  press?: { selector: string; key: string }
  /** Foca o primeiro elemento que bate (para mostrar uma dica que abre com o foco). */
  focus?: string
  /** Passa o mouse sobre o primeiro elemento que bate (para mostrar uma dica que abre com o hover). */
  hover?: string
  /**
   * Sem o quadro de zoom 2: a página toda ganha `font-size: 200%`, e como tudo é rem, fica em escala 2. (O `zoom` do CSS
   * não serve aqui: o `getBoundingClientRect` devolve medidas com zoom e o `position: fixed` as aplica de novo.) Serve para o que se solta no `body` (diálogos, popovers,
   * dicas), que não ficaria dentro do quadro. A janela de 800 x 500 tem 25rem x 15.625rem.
   */
  fullPage?: boolean
}

/** O que a foto de cada componente precisa mostrar além do story padrão. */
const setups: Record<string, Setup> = {
  actionmenu: { args: { open: true } },
  actionlist: { story: 'WithVisuals' },
  copybutton: { story: 'NextToAValue' },
  passwordinput: { story: 'WithAFormControl' },
  passwordrules: { story: 'WithAField' },
  select: { story: 'WithDisabledOption', click: '[aria-haspopup]' },
  autocomplete: { story: 'MultiSelectWithTokens', press: { selector: 'input', key: 'ArrowDown' } },
  token: { story: 'Overview' },
  formcontrol: { story: 'WithError' },
  checkbox: { story: 'Default' },
  textinput: { story: 'LeadingVisual' },
  textarea: { story: 'InFormControl' },
  textinputwithtokens: { story: 'InFormControl' },
  radio: { story: 'Default' },
  checkboxgroup: { story: 'Default' },
  radiogroup: { story: 'Default' },
  toggleswitch: { story: 'On' },
  segmentedcontrol: { story: 'WithLeadingVisuals' },
  iconbutton: { story: 'Group' },
  pagination: { story: 'Default' },
  link: { story: 'Inline' },
  underlinetabs: { story: 'WithCounters' },
  navlist: { story: 'LeadingVisuals' },
  skeletonavatar: { story: 'Default' },
  skeletonbox: { story: 'Default' },
  skeletontext: { story: 'Default' },
  spinner: { story: 'Sizes' },
  avatar: { story: 'Sizes' },
  avatarstack: { story: 'Default' },
  counterlabel: { story: 'InContext' },
  label: { story: 'Variants' },
  labelgroup: { story: 'Truncated' },
  notificationbadge: { story: 'Cover' },
  pageheader: { story: 'Default' },
  splitpagelayout: { story: 'Cover' },
  stack: { story: 'Default' },
  container: { story: 'Default' },
  card: { story: 'Default' },
  statcard: { story: 'Default' },
  daterangepicker: { story: 'Open', fullPage: true },
  table: { story: 'Default' },
  blankslate: { story: 'Small' },
  toast: { story: 'WithUndo' },
  banner: { story: 'Default' },
  progressbar: { story: 'Sizes' },
  inlinemessage: { story: 'Variants' },
  overlay: { story: 'Open', fullPage: true },
  anchoredoverlay: { story: 'Open', fullPage: true },
  dialog: { story: 'Open', fullPage: true },
  confirmationdialog: { story: 'Open', fullPage: true },
  popover: { story: 'Onboarding', fullPage: true },
  tooltip: { story: 'Default', hover: 'button', fullPage: true },
}

const FALLBACK = ['Default', 'Primary']

/** O elemento pinta algo? Caixas só de layout (como o `minHeight` de um decorator) não contam para centralizar. */
function paints(element: Element) {
  if (element instanceof SVGElement || element instanceof HTMLInputElement || element instanceof HTMLImageElement) return true
  const style = getComputedStyle(element)
  if (style.visibility === 'hidden' || style.display === 'none') return false
  const hasBackground = style.backgroundColor !== 'rgba(0, 0, 0, 0)'
  const hasBorder = parseFloat(style.borderTopWidth) > 0 || parseFloat(style.borderBottomWidth) > 0 || parseFloat(style.borderLeftWidth) > 0
  const hasText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())
  return hasBackground || hasBorder || hasText
}

export function Shots() {
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const theme = params.get('theme') === 'light' ? 'light' : 'dark'
  const setup = setups[slug] ?? {}
  const path = Object.keys(stories).find((key) => key.split('/').pop()?.replace('.stories.tsx', '').toLowerCase() === slug)
  const [Story, setStory] = useState<ComponentType<Record<string, unknown>> | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const frame = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (!setup.fullPage) return
    document.documentElement.style.fontSize = '200%'
    return () => {
      document.documentElement.style.fontSize = ''
    }
  }, [setup.fullPage])

  useEffect(() => {
    if (!path) return
    stories[path]().then((module) => {
      const composed = composeStories(module as Parameters<typeof composeStories>[0]) as Record<string, ComponentType<Record<string, unknown>>>
      const name = setup.story ?? FALLBACK.find((candidate) => composed[candidate]) ?? Object.keys(composed)[0]
      setStory(() => composed[name])
    })
  }, [path, setup.story])

  // Abre a lista, se for o caso, e depois centraliza o que foi pintado (lista aberta inclusa) no quadro.
  useEffect(() => {
    if (!Story) return
    const open = setTimeout(() => {
      if (setup.click) content.current?.querySelector<HTMLElement>(setup.click)?.click()
      if (setup.hover) content.current?.querySelector<HTMLElement>(setup.hover)?.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
      if (setup.focus) content.current?.querySelector<HTMLElement>(setup.focus)?.focus()
      if (setup.press) {
        const target = content.current?.querySelector<HTMLElement>(setup.press.selector)
        target?.focus()
        target?.dispatchEvent(new KeyboardEvent('keydown', { key: setup.press.key, bubbles: true }))
      }
    }, 900)
    const center = setTimeout(() => {
      if (setup.fullPage) return
      const frameBox = frame.current?.getBoundingClientRect()
      if (!frameBox || !content.current) return
      const boxes = [...content.current.querySelectorAll('*')]
        .filter(paints)
        .map((element) => element.getBoundingClientRect())
        .filter((box) => box.width > 0 && box.height > 0)
      if (!boxes.length) return
      const left = Math.min(...boxes.map((box) => box.left))
      const right = Math.max(...boxes.map((box) => box.right))
      const top = Math.min(...boxes.map((box) => box.top))
      const bottom = Math.max(...boxes.map((box) => box.bottom))
      // As medidas vêm em pixels da tela; o quadro tem zoom 2, então o deslocamento em CSS é a metade.
      setOffset({
        x: ((frameBox.left + frameBox.right) / 2 - (left + right) / 2) / 2,
        y: ((frameBox.top + frameBox.bottom) / 2 - (top + bottom) / 2) / 2,
      })
    }, 600)
    return () => {
      clearTimeout(open)
      clearTimeout(center)
    }
  }, [Story, setup.click, setup.press, setup.focus, setup.hover, setup.fullPage])

  if (!path) return <p>Sem story para {slug}.</p>
  if (!Story) return null

  if (setup.fullPage) {
    return (
      <>
        <style>{'devframes-dock-embedded { display: none !important; }'}</style>
        <div ref={content} style={{ display: 'grid', placeItems: 'center', position: 'fixed', top: 0, left: 0, width: '25rem', height: '15.625rem', background: 'var(--color-bg-subtle)' }}>
          <Story {...setup.args} />
        </div>
      </>
    )
  }

  // A foto é um quadro de 25rem x 15.625rem (16:10) com zoom 2: a janela do Chrome não passa de 800 x 500, e o zoom
  // dá a nitidez de uma tela 2x. O selo das devtools do Vite não entra na foto.
  return (
    <>
      <style>{'devframes-dock-embedded { display: none !important; }'}</style>
      <div
        ref={frame}
        style={{
          zoom: 2,
          display: 'grid',
          placeItems: 'center',
          width: '25rem',
          height: '15.625rem',
          overflow: 'hidden',
          background: 'var(--color-bg-subtle)',
        }}
      >
        <div ref={content} style={{ maxWidth: '22rem', translate: `${offset.x}px ${offset.y}px` }}>
          <Story {...setup.args} />
        </div>
      </div>
    </>
  )
}
