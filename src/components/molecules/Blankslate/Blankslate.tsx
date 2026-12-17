import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { Button, type ButtonProps, type Visual as Icon } from '../../atoms/Button/Button.tsx'
import { Link } from '../../atoms/Link/Link.tsx'
import './Blankslate.scss'

type BlankslateProps = HTMLAttributes<HTMLDivElement> & {
  /** `Blankslate.Visual`, `.Heading`, `.Description`, `.PrimaryAction` e `.SecondaryAction`, nesta ordem. */
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
  /** Uma borda, para quando há outras coisas na tela. */
  border?: boolean
  /** Limita a largura e centraliza. */
  narrow?: boolean
  /** Mais respiro em volta. */
  spacious?: boolean
}

/** O estado vazio: diz por que não há nada ali e o que fazer. */
export function Blankslate({ children, size = 'md', border = false, narrow = false, spacious = false, className = '', ...props }: BlankslateProps) {
  const classes = [
    'blankslate',
    `blankslate--${size}`,
    border && 'blankslate--border',
    narrow && 'blankslate--narrow',
    spacious && 'blankslate--spacious',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div {...props} className={classes}>
      <div className="blankslate__content">{children}</div>
    </div>
  )
}

/** O ícone, numa caixa. É decorativo; se disser algo que o texto não diz, passe `aria-label`. */
function Visual({ children, className = '', 'aria-label': label, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`blankslate__visual ${className}`.trim()}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {children}
    </span>
  )
}

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** O nível certo para a página. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

function Heading({ as: Element = 'h2', className = '', ...props }: HeadingProps) {
  return <Element {...props} className={`blankslate__heading ${className}`.trim()} />
}

function Description({ className = '', ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={`blankslate__description ${className}`.trim()} />
}

type PrimaryActionProps = Omit<ButtonProps, 'variant' | 'size'> & {
  /** Com `href`, é um link com cara de botão. */
  href?: string
}

/** A ação principal, como criar o primeiro item. Uma só. */
function PrimaryAction({ href, className = '', children, leadingVisual: Leading, ...props }: PrimaryActionProps) {
  const classes = `blankslate__primary ${className}`.trim()
  if (href === undefined) {
    return (
      <Button {...props} variant="primary" leadingVisual={Leading as Icon | undefined} className={classes}>
        {children}
      </Button>
    )
  }
  return (
    <a
      {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      href={href}
      className={`button button--primary button--md ${classes}`}
    >
      {Leading && <Leading className="button__icon" aria-hidden="true" />}
      <span className="button__label">{children}</span>
    </a>
  )
}

/** Um link de apoio, como a documentação do assunto. */
function SecondaryAction({ className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <Link {...props} className={`blankslate__secondary ${className}`.trim()} />
}

Blankslate.Visual = Visual
Blankslate.Heading = Heading
Blankslate.Description = Description
Blankslate.PrimaryAction = PrimaryAction
Blankslate.SecondaryAction = SecondaryAction
