import { User } from 'lucide-react'
import { useState, type ImgHTMLAttributes } from 'react'
import type { AvatarSize } from './sizes.ts'
import './Avatar.scss'

export type AvatarProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> & {
  /** A foto. Sem ela, ou se não carregar, aparecem as iniciais. */
  src?: string
  /** O nome para leitores de tela. Passe quando o nome não está escrito ao lado; vazio, o avatar é decorativo. */
  alt?: string
  /** De quem são as iniciais, quando `alt` está vazio. */
  name?: string
  /** `xs` 1,25rem, `sm` 1,5rem, `md` 2rem, `lg` 3rem e `xl` 4rem. */
  size?: AvatarSize
  /** Quadrado para o que não é uma pessoa: empresa, time, robô. */
  square?: boolean
  /** Um anel da cor da página em volta, que separa o avatar do que está atrás. Dentro de um `AvatarStack`, vale `true` se você não disser nada. */
  border?: boolean
}

const initials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0]?.slice(0, 1) ?? '')
}

/** A imagem de uma pessoa ou de uma organização. */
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
