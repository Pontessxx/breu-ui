import { Logo } from '../../atoms/Logo/Logo.tsx'
import './Wireframe.scss'

export type WireframeRegion = {
  /** `nav` e `content` são blocos. `bar` é uma faixa fina: abas, link de voltar, botão de filtro. */
  kind: 'nav' | 'content' | 'bar'
  /** Texto curto dentro do bloco. */
  label?: string
  /** Blocos dentro, empilhados na vertical. */
  children?: WireframeRegion[]
}

type WireframeProps = {
  /** Nome na etiqueta acima da janela. */
  title: string
  size: 'narrow' | 'regular' | 'wide'
  /** Blocos lado a lado, da esquerda para a direita. */
  regions: WireframeRegion[]
}

function Region({ kind, label, children }: WireframeRegion) {
  if (children) {
    return (
      <div className="wireframe__stack">
        {children.map((child, index) => (
          <Region key={index} {...child} />
        ))}
      </div>
    )
  }
  return <span className={`wireframe__region wireframe__region--${kind}`}>{label}</span>
}

/** Desenho esquemático de uma janela, para mostrar como uma navegação se organiza. */
export function Wireframe({ title, size, regions }: WireframeProps) {
  return (
    <figure className={`wireframe wireframe--${size}`}>
      <figcaption className="wireframe__tag">{title}</figcaption>
      <div className="wireframe__frame" aria-hidden="true">
        <div className="wireframe__bar">
          <Logo size="1rem" />
          <span className="wireframe__avatar" />
        </div>
        <div className="wireframe__body">
          {regions.map((region, index) => (
            <Region key={index} {...region} />
          ))}
        </div>
      </div>
    </figure>
  )
}

/** Várias janelas lado a lado, numa moldura só. */
export function WireframeRow({ children }: { children: React.ReactNode }) {
  return <div className="wireframe-row">{children}</div>
}
