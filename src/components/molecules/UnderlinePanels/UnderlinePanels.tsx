import { isValidElement, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import type { Visual } from '../../atoms/Button/Button.tsx'
import { flattenChildren } from '../../../utils/children.ts'
import './UnderlinePanels.scss'

type TabProps = {
  /** O título da aba. Curto. */
  children: string
  /** Um número ao lado do título, como os itens da lista. */
  counter?: number | string
  /** Um ícone antes do título. É decorativo. */
  leadingVisual?: Visual
}

type PanelProps = { children: ReactNode }

/** Uma aba. A i-ésima `Tab` abre o i-ésimo `Panel`. Só dentro de `UnderlinePanels`. */
function Tab(_props: TabProps) {
  return null
}
Tab.panelsPart = 'tab'

/** O conteúdo de uma aba. */
function Panel({ children }: PanelProps) {
  return <>{children}</>
}
Panel.panelsPart = 'panel'


type UnderlinePanelsProps = {
  /** O nome do conjunto de abas, para leitores de tela. */
  'aria-label': string
  /** As `UnderlinePanels.Tab` e os `UnderlinePanels.Panel`, nesta ordem: primeiro todas as abas, depois os painéis. */
  children: ReactNode
  /** Qual aba está aberta, quando quem usa guarda o estado. */
  selectedIndex?: number
  /** Qual aba abre primeiro, quando o componente guarda o estado. O padrão é a primeira. */
  defaultSelectedIndex?: number
  /** Chamado ao trocar de aba, pelo clique ou pelo teclado. */
  onSelect?: (index: number) => void
}

const part = (node: ReactNode) =>
  isValidElement(node) && typeof node.type === 'function' && 'panelsPart' in node.type ? (node.type.panelsPart as string) : undefined

/**
 * Abas que trocam o conteúdo da mesma página, como Todas, Enviadas e Arquivadas. Para vistas que são páginas com
 * endereço próprio, use `UnderlineNav`. A aba abre ao receber o foco pelas setas, e os painéis ficam na página,
 * escondidos, para guardar o que foi digitado neles.
 */
export function UnderlinePanels({ 'aria-label': label, children, selectedIndex, defaultSelectedIndex = 0, onSelect }: UnderlinePanelsProps) {
  const uid = useId()
  const nodes = flattenChildren(children)
  const tabs = nodes.filter((node) => part(node) === 'tab') as ReactElement<TabProps>[]
  const panels = nodes.filter((node) => part(node) === 'panel') as ReactElement<PanelProps>[]
  const [own, setOwn] = useState(defaultSelectedIndex)
  const selected = Math.min(selectedIndex ?? own, Math.max(tabs.length - 1, 0))
  const list = useRef<HTMLDivElement>(null)

  const select = (index: number, focus = false) => {
    if (selectedIndex === undefined) setOwn(index)
    onSelect?.(index)
    if (focus) {
      const target = list.current?.querySelectorAll<HTMLElement>('[role=tab]')[index]
      target?.focus()
      // Num conjunto que rola para o lado, a aba nova entra na parte visível.
      target?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const next: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in next)) return
    event.preventDefault()
    select(next[event.key], true)
  }

  return (
    <div className="underline-panels">
      <div ref={list} role="tablist" aria-label={label} className="underline-panels__list">
        {tabs.map((tab, index) => {
          const Icon = tab.props.leadingVisual
          const current = index === selected
          return (
            <button
              key={index}
              type="button"
              role="tab"
              id={`${uid}-tab-${index}`}
              aria-selected={current}
              aria-controls={`${uid}-panel-${index}`}
              tabIndex={current ? 0 : -1}
              className="underline-panels__tab"
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {Icon && <Icon className="underline-panels__icon" aria-hidden="true" />}
              {tab.props.children}
              {tab.props.counter !== undefined && <span className="underline-panels__counter">{tab.props.counter}</span>}
            </button>
          )
        })}
      </div>
      {panels.map((panel, index) => (
        <div
          key={index}
          role="tabpanel"
          id={`${uid}-panel-${index}`}
          aria-labelledby={`${uid}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
          className="underline-panels__panel"
        >
          {panel.props.children}
        </div>
      ))}
    </div>
  )
}

UnderlinePanels.Tab = Tab
UnderlinePanels.Panel = Panel
