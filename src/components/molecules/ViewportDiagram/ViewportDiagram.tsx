import { Logo } from '../../atoms/Logo/Logo.tsx'
import './ViewportDiagram.scss'

type Region = 'content' | 'pane'

const windows: { name: string; regions: Region[] }[] = [
  { name: 'Narrow', regions: ['content'] },
  { name: 'Regular', regions: ['pane', 'content'] },
  { name: 'Wide', regions: ['pane', 'content', 'pane'] },
]

function Window({ name, regions }: (typeof windows)[number]) {
  return (
    <figure className={`viewport-diagram__window viewport-diagram__window--${name.toLowerCase()}`}>
      <figcaption className="viewport-diagram__tag">{name}</figcaption>
      <div className="viewport-diagram__frame" aria-hidden="true">
        <div className="viewport-diagram__bar">
          <Logo size="1rem" />
          <span className="viewport-diagram__avatar" />
        </div>
        <div className="viewport-diagram__body">
          {regions.map((region, index) => (
            <span key={index} className={`viewport-diagram__region viewport-diagram__region--${region}`} />
          ))}
        </div>
      </div>
    </figure>
  )
}

/** Desenho das três faixas de largura: quantas colunas cabem em cada uma. */
export function ViewportDiagram() {
  const [narrow, ...desktop] = windows

  return (
    <div className="viewport-diagram" role="img" aria-label="Narrow shows one column. Regular shows a pane and the content. Wide shows a pane on each side of the content.">
      <section className="viewport-diagram__group">
        <h4 className="viewport-diagram__title">Mobile-friendly patterns</h4>
        <div className="viewport-diagram__row">
          <Window {...narrow} />
        </div>
      </section>
      <section className="viewport-diagram__group viewport-diagram__group--desktop">
        <h4 className="viewport-diagram__title">Desktop-friendly patterns</h4>
        <div className="viewport-diagram__row">
          {desktop.map((w) => (
            <Window key={w.name} {...w} />
          ))}
        </div>
      </section>
    </div>
  )
}
