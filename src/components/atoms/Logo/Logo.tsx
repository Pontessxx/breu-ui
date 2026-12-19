import { PANTHER_EYES, PANTHER_HEAD } from './paths.ts'
import './Logo.scss'

type LogoProps = {
  /** Side of the square, as a CSS length. Defaults to the md control height. */
  size?: string
}

/** The panther's head. The color follows the text; the eyes follow --mark-eye. */
export function Logo({ size = 'var(--control-md)' }: LogoProps) {
  return (
    <svg className="logo" style={{ width: size, height: size }} viewBox="0 0 512 512" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={PANTHER_HEAD} />
      <path className="logo__eye" d={PANTHER_EYES} />
    </svg>
  )
}
