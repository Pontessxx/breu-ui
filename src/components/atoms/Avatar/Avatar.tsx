import { User } from 'lucide-react'
import { useState, type CSSProperties, type ImgHTMLAttributes } from 'react'
import './Avatar.scss'

export type AvatarProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> & {
  /** A foto. Sem ela, ou se não carregar, aparecem as iniciais. */
  src?: string
  /** O nome para leitores de tela. Passe quando o nome não está escrito ao lado; vazio, o avatar é decorativo. */
  alt?: string
  /** De quem são as iniciais, quando `alt` está vazio. */
  name?: string
  /** A largura e a altura, na escala do Primer: 16 a 64, onde 16 é 1rem. */
  size?: number
  /** Quadrado para o que não é uma pessoa: empresa, time, robô. */
  square?: boolean
}

const initials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0]?.slice(0, 1) ?? '')
}

/** A imagem de uma pessoa ou de uma organização. */
export function Avatar({ src, alt = '', name, size = 28, square = false, className = '', style, ...props }: AvatarProps) {
  const [failed, setFailed] = useState<string>()
  const classes = `avatar${square ? ' avatar--square' : ''} ${className}`.trim()
  const sized = { '--avatar-size': `${size / 16}rem`, ...style } as CSSProperties

  if (src && failed !== src) {
    return <img {...props} src={src} alt={alt} className={classes} style={sized} onError={() => setFailed(src)} />
  }
  const letters = initials(name || alt)
  return (
    <span
      className={classes}
      style={sized}
      title={props.title}
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
    >
      {letters ? <span aria-hidden="true">{letters.toUpperCase()}</span> : <User aria-hidden="true" />}
    </span>
  )
}
