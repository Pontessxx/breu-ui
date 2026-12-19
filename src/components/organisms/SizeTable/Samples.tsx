import type { CSSProperties } from 'react'
import './Samples.scss'

export type ControlStep = 'sm' | 'md' | 'lg' | 'xl'
export type ControlPart = 'size' | 'gap' | 'padding-block' | 'padding-inline'

type ControlSampleProps = {
  step: ControlStep
  part: ControlPart
  /** The row's token, for the striped part. E.g. --control-md-padding-inline-normal */
  token: string
}

/** A control with the measured part striped: that is where the token acts. */
export function ControlSample({ step, part, token }: ControlSampleProps) {
  const inline = part === 'padding-inline' ? `var(${token})` : `var(--control-${step}-padding-inline-normal)`
  const style = {
    '--sample-height': `var(--control-${step})`,
    '--sample-gap': `var(--control-${step}-gap)`,
    '--sample-padding-block': `var(--control-${step}-padding-block)`,
    '--sample-padding-inline': inline,
    fontSize: `var(--font-size-${step})`,
    lineHeight: `var(--line-height-${step})`,
  } as CSSProperties

  return (
    <span className={`sample-control sample-control--${part}`} style={style} aria-hidden="true">
      <span className="sample-control__edge" />
      <span className="sample-control__icon" />
      <span className="sample-control__gap" />
      label
      <span className="sample-control__edge" />
    </span>
  )
}

type StackSampleProps = {
  part: 'gap' | 'padding'
  token: string
}

/** Gap: three items with the space striped. Padding: the core surrounded by stripes. */
export function StackSample({ part, token }: StackSampleProps) {
  const size = `var(${token})`

  if (part === 'padding') {
    return (
      <span className="sample-stack sample-stack--padding" style={{ padding: size }} aria-hidden="true">
        <span className="sample-stack__inner" />
      </span>
    )
  }

  return (
    <span className="sample-stack" aria-hidden="true">
      <span className="sample-stack__item" />
      <span className="sample-stack__hatch" style={{ height: size }} />
      <span className="sample-stack__item" />
      <span className="sample-stack__hatch" style={{ height: size }} />
      <span className="sample-stack__item" />
    </span>
  )
}
