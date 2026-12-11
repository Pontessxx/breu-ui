import { TrendingUp } from 'lucide-react'
import { useId, useState } from 'react'
import './SampleChart.scss'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const balance = [12980, 13420, 13100, 14050, 14800, 14520, 15300, 15950, 16400, 16880, 17520, 18420]

const ranges = [6, 12] as const

// Medidas do desenho, em unidades do viewBox. O gráfico escala com a largura da página.
const W = 720
const H = 260
const pad = { left: 48, right: 12, top: 12, bottom: 28 }
const step = 2500

const brl = (value: number) => `R$${value.toLocaleString('en-US')}`
const short = (value: number) => `${value / 1000}k`

/** Gráfico de linha com área, só com tokens: o saldo mês a mês, com tooltip e filtro de período. */
export function SampleChart() {
  const gradientId = useId()
  const [range, setRange] = useState<(typeof ranges)[number]>(12)
  const [active, setActive] = useState<number | null>(null)

  const labels = months.slice(-range)
  const values = balance.slice(-range)
  const min = Math.floor(Math.min(...values) / step) * step
  const max = Math.ceil(Math.max(...values) / step) * step
  const innerW = W - pad.left - pad.right
  const innerH = H - pad.top - pad.bottom
  const x = (i: number) => pad.left + (i * innerW) / (values.length - 1)
  const y = (v: number) => pad.top + innerH - ((v - min) / (max - min)) * innerH
  const base = pad.top + innerH

  const ticks: number[] = []
  for (let v = min; v <= max; v += step) ticks.push(v)

  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')
  const area = `${line}L${x(values.length - 1)},${base}L${x(0)},${base}Z`

  const onMove = (event: React.PointerEvent<SVGRectElement>) => {
    const box = event.currentTarget.ownerSVGElement!.getBoundingClientRect()
    const point = ((event.clientX - box.left) * W) / box.width
    setActive(Math.max(0, Math.min(values.length - 1, Math.round(((point - pad.left) / innerW) * (values.length - 1)))))
  }

  const change = active !== null && active > 0 ? values[active] - values[active - 1] : null
  const flip = active !== null && x(active) / W > 0.5

  return (
    <figure className="sample-chart">
      <figcaption className="sample-chart__head">
        <div>
          <p className="sample-chart__subtitle">Balance over 2026</p>
          <div className="sample-chart__headline">
            <span className="sample-chart__value">{brl(balance[balance.length - 1])}</span>
            <span className="sample-chart__badge">
              <TrendingUp className="sample-chart__badge-icon" aria-hidden="true" />
              +42% this year
            </span>
          </div>
        </div>
        <div className="sample-chart__range" role="group" aria-label="Period">
          {ranges.map((option) => (
            <button
              key={option}
              type="button"
              className="sample-chart__range-button"
              aria-pressed={range === option}
              onClick={() => setRange(option)}
            >
              {option}M
            </button>
          ))}
        </div>
      </figcaption>

      <div className="sample-chart__plot">
        <svg
          className="sample-chart__svg"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Monthly balance in 2026, from ${brl(values[0])} to ${brl(values[values.length - 1])}`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="sample-chart__stop" stopOpacity="0.16" />
              <stop offset="1" className="sample-chart__stop" stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((tick) => (
            <g key={tick}>
              <line className="sample-chart__grid" x1={pad.left} x2={W - pad.right} y1={y(tick)} y2={y(tick)} />
              <text className="sample-chart__label" x={pad.left - 8} y={y(tick) + 4} textAnchor="end">
                {short(tick)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => (
            <text key={label} className="sample-chart__label" x={x(i)} y={H - 8} textAnchor="middle">
              {label}
            </text>
          ))}
          <line className="sample-chart__axis" x1={pad.left} x2={W - pad.right} y1={base} y2={base} />
          <path d={area} fill={`url(#${gradientId})`} />
          <path className="sample-chart__line" d={line} />
          {active !== null && (
            <g>
              <line className="sample-chart__crosshair" x1={x(active)} x2={x(active)} y1={pad.top} y2={base} />
              <circle className="sample-chart__point" cx={x(active)} cy={y(values[active])} r="5" />
            </g>
          )}
          <rect
            className="sample-chart__hit"
            x={pad.left}
            y={pad.top}
            width={innerW}
            height={innerH}
            onPointerMove={onMove}
            onPointerLeave={() => setActive(null)}
          />
        </svg>

        {active !== null && (
          <div
            className={`sample-chart__tip${flip ? ' sample-chart__tip--left' : ''}`}
            style={{ left: `${(x(active) / W) * 100}%`, top: `${(y(values[active]) / H) * 100}%` }}
            role="status"
          >
            <div className="sample-chart__tip-title">{labels[active]} 2026</div>
            <div className="sample-chart__tip-row">
              <span className="sample-chart__tip-name">
                <i className="sample-chart__key" aria-hidden="true" />
                Balance
              </span>
              <b>{brl(values[active])}</b>
            </div>
            {change !== null && (
              <div className="sample-chart__tip-row">
                <span>vs. previous month</span>
                <b className={`sample-chart__change sample-chart__change--${change >= 0 ? 'up' : 'down'}`}>
                  {change >= 0 ? '+' : '−'} {brl(Math.abs(change))}
                </b>
              </div>
            )}
          </div>
        )}
      </div>
    </figure>
  )
}
