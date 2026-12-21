import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { ChangeEvent, CSSProperties, Ref, TextareaHTMLAttributes } from 'react'
import { useFormControlProps } from '../../../hooks/FormControlContext.ts'
import './Textarea.scss'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /** Which directions the box can be resized in. Defaults to `vertical`. */
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  /** The box grows with the text instead of scrolling. Use it with `maxHeight` so it does not grow forever. */
  autoSize?: boolean
  /** The minimum height, in rem, such as `6rem`. */
  minHeight?: string
  /** The maximum height, in rem, such as `16rem`. Text beyond it scrolls. */
  maxHeight?: string
  /** The maximum number of characters. Shows how many are left, or how many are over. The field does not block typing. */
  characterLimit?: number
  /** Only sets aria-invalid and the border color. For the message, use `FormControl.Validation`. */
  validationStatus?: 'error' | 'success'
  ref?: Ref<HTMLTextAreaElement>
}

// A altura que cabe o texto todo. O scrollHeight não conta a borda, então ela entra na conta.
function fitHeight(node: HTMLTextAreaElement) {
  node.style.height = 'auto'
  node.style.height = `${node.scrollHeight + (node.offsetHeight - node.clientHeight)}px`
}

/**
 * Multi-line text. Only the box: the label, the caption and the message come from `FormControl`.
 * To mark an error, use `aria-invalid="true"` (or `validationStatus`), as in TextInput.
 */
export function Textarea({
  className = '',
  rows = 3,
  resize = 'vertical',
  autoSize = false,
  minHeight,
  maxHeight,
  characterLimit,
  validationStatus,
  onChange,
  style,
  ref,
  ...props
}: TextareaProps) {
  const own = useRef<HTMLTextAreaElement | null>(null)
  const counterId = useId()
  const [length, setLength] = useState(String(props.value ?? props.defaultValue ?? '').length)
  const [announce, setAnnounce] = useState('')
  const control = useFormControlProps({
    ...props,
    'aria-invalid': validationStatus === 'error' ? true : props['aria-invalid'],
    'data-validation': validationStatus === 'success' ? 'success' : undefined,
  })

  const controlled = props.value !== undefined
  const count = controlled ? String(props.value).length : length
  const over = characterLimit !== undefined && count > characterLimit

  // Com autoSize, a altura segue o conteúdo. É medida na hora: não existe valor fixo para ela.
  useLayoutEffect(() => {
    const node = own.current
    if (!autoSize || !node) return
    fitHeight(node)
  }, [autoSize, count, props.value])

  // A largura também muda a altura: mais estreita, o texto quebra em mais linhas. A fonte que termina de carregar, idem.
  // Só a largura conta: a altura é a própria medida, e reagir a ela mediria sem fim.
  useEffect(() => {
    const node = own.current
    if (!autoSize || !node) return
    let width = node.offsetWidth
    const observer = new ResizeObserver(() => {
      if (node.offsetWidth === width) return
      width = node.offsetWidth
      fitHeight(node)
    })
    observer.observe(node)
    let active = true
    void document.fonts?.ready.then(() => {
      if (active) fitHeight(node)
    })
    return () => {
      active = false
      observer.disconnect()
    }
  }, [autoSize])

  // Quem usa leitor de tela ouve o restante só depois de uma pausa, não a cada tecla.
  useEffect(() => {
    if (characterLimit === undefined) return
    const timer = setTimeout(() => {
      const left = characterLimit - count
      setAnnounce(left >= 0 ? `${left} characters remaining` : `${-left} characters over the limit`)
    }, 600)
    return () => clearTimeout(timer)
  }, [characterLimit, count])

  const setRef = (node: HTMLTextAreaElement | null) => {
    own.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  const describedBy = [control['aria-describedby'], characterLimit !== undefined ? counterId : undefined].filter(Boolean).join(' ') || undefined
  const textarea = (
    <textarea
      {...props}
      {...control}
      ref={setRef}
      aria-invalid={over ? true : control['aria-invalid']}
      aria-describedby={describedBy}
      className={`textarea textarea--resize-${autoSize ? 'none' : resize} ${className}`.trim()}
      rows={rows}
      style={{ minHeight, maxHeight, ...style } as CSSProperties}
      onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
        setLength(event.target.value.length)
        onChange?.(event)
      }}
    />
  )

  if (characterLimit === undefined) return textarea
  const left = characterLimit - count
  return (
    <div className="textarea-box">
      {textarea}
      <p id={counterId} className={`textarea-box__counter${over ? ' textarea-box__counter--over' : ''}`}>
        <span aria-hidden="true">{left >= 0 ? `${left} characters remaining` : `${-left} characters over the limit`}</span>
        <span className="textarea-box__live" role="status">
          {announce}
        </span>
      </p>
    </div>
  )
}
