/**
 * Regras do teste de acessibilidade que não valem para uma página específica. Use em `parameters.a11y` só com um motivo:
 * todo o resto derruba o `npm test`.
 */

type Rule = { id: string; enabled?: boolean; selector?: string }

/** A página mostra o mesmo componente várias vezes, como exemplo. Num app, cada região teria um nome próprio. */
export const repeatedLandmarks: Rule = { id: 'landmark-unique', enabled: false }

/** A página mostra de propósito a cor de algo desabilitado, que a WCAG dispensa do contraste mínimo. */
export const disabledSamples: Rule = { id: 'color-contrast', selector: '*:not(.card--disabled *):not(.token-table__text)' }

/** As exceções de uma página, no formato de `parameters.a11y`. */
export const a11yExceptions = (...rules: Rule[]) => ({ config: { rules } })
