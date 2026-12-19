import { User } from 'lucide-react'
import { useState, type ImgHTMLAttributes } from 'react'
import type { AvatarSize } from './sizes.ts'
import './Avatar.scss'

export type AvatarProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> & {
  /** The photo. Without it, or if it does not load, the initials appear. */
  src?: string
  /** The name for screen readers. Pass it when the name is not written alongside; empty, the avatar is decorative. */
  alt?: string
  /** Whose initials to show when `alt` is empty. */
  name?: string
  /** `xs` 1.25rem, `sm` 1.5rem, `md` 2rem, `lg` 3rem and `xl` 4rem. */
  size?: AvatarSize
  /** Square, for anything that is not a person: a company, a team, a bot. */
  square?: boolean
  /** A ring in the page color around the avatar, separating it from what is behind. Inside an `AvatarStack` it is `true` unless you say otherwise. */
  border?: boolean
}

const initials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0]?.slice(0, 1) ?? '')
}

/** The image of a person or an organization. */
export function Avatar({ src, alt = '', name, size = 'md', square = false, border = false, className = '', ...props }: AvatarProps) {
  const [failed, setFailed] = useState<string>()
  const classes = `avatar avatar--size-${size}${square ? ' avatar--square' : ''}${border ? ' avatar--border' : ''} ${className}`.trim()

  if (src && failed !== src) {
    return <img {...props} src={src} alt={alt} className={classes} onError={() => setFailed(src)} />
  }
  const letters = initials(name || alt)
  return (
    <span
      className={classes}
     
      title={props.title}
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
    >
      {letters ? <span aria-hidden="true">{letters.toUpperCase()}</span> : <User aria-hidden="true" />}
    </span>
  )
}
