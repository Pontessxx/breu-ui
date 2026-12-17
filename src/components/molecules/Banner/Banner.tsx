import { CircleCheck, CircleX, Info, Sparkles, TriangleAlert, X } from 'lucide-react'
import { useContext, useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { Button, type ButtonProps } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { BannerContext } from './BannerContext.ts'
import './Banner.scss'

export type BannerVariant = 'info' | 'success' | 'warning' | 'critical' | 'upsell'

const VARIANTS = {
  info: { icon: Info, label: 'Information' },
  success: { icon: CircleCheck, label: 'Success' },
  warning: { icon: TriangleAlert, label: 'Warning' },
  critical: { icon: CircleX, label: 'Critical' },
  upsell: { icon: Sparkles, label: 'Recommendation' },
}

type BannerProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  ref?: Ref<HTMLElement>
  /** `Banner.Title` (obrigatório), `Banner.Description` e as ações. */
  children: ReactNode
  /** O tipo da mensagem. Define a cor, o ícone e o nome da região. */
  variant?: BannerVariant
  /** Esconde o título na tela. Ele continua na hierarquia de títulos, para o leitor de tela. */
  hideTitle?: boolean
  /** Outro ícone. Só vale em `info` e `upsell`: nas outras, o ícone diz o tipo. */
  leadingVisual?: ReactNode
  /** Mostra o botão de fechar. Quem usa esconde o banner e leva o foco a um lugar útil. */
  onDismiss?: () => void
  /** `compact` tem menos respiro. */
  layout?: 'default' | 'compact'
  /** `inline`: ações ao lado do texto. `stacked`: embaixo. `default`: ao lado se houver uma linha só de texto. */
  actionsLayout?: 'default' | 'inline' | 'stacked'
  /** Sem bordas laterais nem cantos, para lugares apertados: diálogo, tabela, card. */
  flush?: boolean
}

/**
 * Uma mensagem em destaque sobre a página ou uma seção. É uma região (`section`) com o nome do tipo, e o título é
 * um cabeçalho. Para receber o foco (depois de um envio com erro, por exemplo), passe `ref` e chame `focus()`.
 */
export function Banner({
  children,
  variant = 'info',
  hideTitle = false,
  leadingVisual,
  onDismiss,
  layout = 'default',
  actionsLayout = 'default',
  flush = false,
  className = '',
  ...props
}: BannerProps) {
  const titleId = useId()
  const { icon: Icon, label } = VARIANTS[variant]
  const custom = variant === 'info' || variant === 'upsell' ? leadingVisual : undefined
  const classes = ['banner', `banner--${variant}`, `banner--actions-${actionsLayout}`, layout === 'compact' && 'banner--compact', flush && 'banner--flush', className]
    .filter(Boolean)
    .join(' ')

  return (
    <BannerContext.Provider value={{ titleId, hideTitle }}>
      <section aria-label={label} tabIndex={-1} {...props} className={classes}>
        <span className="banner__visual" aria-hidden="true">{custom ?? <Icon />}</span>
        <div className="banner__body">{children}</div>
        {onDismiss && (
          <IconButton className="banner__dismiss" icon={X} variant="ghost" size="sm" aria-label="Dismiss banner" onClick={onDismiss} />
        )}
      </section>
    </BannerContext.Provider>
  )
}

function Title({ as: Heading = 'h2', children, className = '' }: { as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'; children: ReactNode; className?: string }) {
  const banner = useContext(BannerContext)
  return (
    <Heading id={banner?.titleId} className={`banner__title${banner?.hideTitle ? ' banner__title--hidden' : ''} ${className}`.trim()}>
      {children}
    </Heading>
  )
}

function Description({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={`banner__description ${className}`.trim()}>
      {children}
    </div>
  )
}

/** A ação recomendada. Uma só por banner. */
function PrimaryAction({ className = '', ...props }: Omit<ButtonProps, 'variant' | 'size'>) {
  return <Button {...props} variant="secondary" size="sm" className={`banner__action ${className}`.trim()} />
}

/** A ação de apoio, como saber mais. */
function SecondaryAction({ className = '', ...props }: Omit<ButtonProps, 'variant' | 'size'>) {
  return <Button {...props} variant="ghost" size="sm" className={`banner__action ${className}`.trim()} />
}

Banner.Title = Title
Banner.Description = Description
Banner.PrimaryAction = PrimaryAction
Banner.SecondaryAction = SecondaryAction
