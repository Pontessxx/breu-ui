import { Check, Circle, X } from 'lucide-react'
import { useId } from 'react'
import './PasswordRules.scss'

export type PasswordRule = {
  /** What the password needs, as a short phrase: "At least 8 characters". */
  label: string
  /** Receives the typed password and says whether it meets the rule. */
  test: (value: string) => boolean
}

type PasswordRulesProps = {
  /** The password being typed. */
  value: string
  /** The rules, in the order they are listed. The policy is yours: the component only shows it. */
  rules: PasswordRule[]
  /** The text above the list. */
  label?: string
  /** Pending rules turn red. Use it after the person tried to send the form, not while they type. */
  invalid?: boolean
  /** Put the same id in the field's `aria-describedby`, so the rules are read with the field. */
  id?: string
}

/**
 * The rules a new password must meet, with a mark for each one the typed value already meets. Pending rules are
 * neutral while people type, and turn red only with `invalid`. The state is always in the text, not only in the icon
 * or the color, and a hidden status says "3 of 4 requirements met" when that number changes.
 */
export function PasswordRules({ value, rules, label = 'Password requirements', invalid = false, id }: PasswordRulesProps) {
  const titleId = useId()
  const results = rules.map((rule) => ({ label: rule.label, met: rule.test(value) }))
  const metCount = results.filter((result) => result.met).length

  return (
    <div className="password-rules">
      <div id={id}>
        <p id={titleId} className="password-rules__title">
          {label}
        </p>
        <ul className="password-rules__list" aria-labelledby={titleId}>
          {results.map(({ label: ruleLabel, met }) => {
            const state = met ? 'met' : invalid ? 'invalid' : 'pending'
            const Icon = met ? Check : invalid ? X : Circle
            return (
              <li key={ruleLabel} className={`password-rules__item password-rules__item--${state}`}>
                <Icon className="password-rules__icon" aria-hidden="true" />
                <span>
                  {ruleLabel}
                  <span className="password-rules__state">{met ? ', met' : ', not met'}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      {/* Muda só quando o número de regras cumpridas muda: quem usa leitor de tela não ouve a cada tecla. */}
      <span role="status" className="password-rules__status">
        {`${metCount} of ${rules.length} requirements met`}
      </span>
    </div>
  )
}
