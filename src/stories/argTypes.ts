import type { ArgTypes } from '@storybook/react-vite'
import { ArrowRight, Plus, Search, Tag, Trash2 } from 'lucide-react'

/**
 * Peças para organizar os `argTypes` dos stories sem repetir. A descrição e o tipo continuam vindo do JSDoc do
 * componente: aqui só se diz em qual grupo a prop fica e qual controle ela usa.
 */

/** Os grupos da tabela de props e do painel Controls, na ordem em que aparecem. */
export type PropCategory = 'Content' | 'Appearance' | 'State' | 'Behavior' | 'Accessibility'

/** Põe as props num grupo: `inCategory('State', 'loading', 'inactive')`. */
export function inCategory(category: PropCategory, ...names: string[]): ArgTypes {
  return Object.fromEntries(names.map((name) => [name, { table: { category } }]))
}

/** Tira o controle de props que não se editam num campo, como `children` de um Select ou um elemento React. */
export function noControl(...names: string[]): ArgTypes {
  return Object.fromEntries(names.map((name) => [name, { control: false }]))
}

/** Alguns ícones para escolher no painel Controls. Escolher `None` tira o ícone. */
const ICONS = { None: undefined, Plus, ArrowRight, Trash2, Tag, Search }

/** Uma prop que recebe um ícone vira uma lista de ícones, em vez de "Set object". */
export const iconControl: ArgTypes[string] = { control: 'select', options: Object.keys(ICONS), mapping: ICONS }

/** Props de ícone com a lista acima: `iconProps('leadingVisual', 'trailingVisual')`. */
export function iconProps(...names: string[]): ArgTypes {
  return Object.fromEntries(names.map((name) => [name, iconControl]))
}

/** O `disabled` nativo, que os stories usam mas o componente não declara. */
export const disabledArgType: ArgTypes = {
  disabled: {
    control: 'boolean',
    description: 'Turns the control off: it leaves the Tab order and accepts no clicks or typing.',
    table: { category: 'State', type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
  },
}

/** Junta várias peças num `argTypes` só. A mesma prop em duas peças soma os campos, inclusive o `table`. */
export function argTypes(...parts: ArgTypes[]): ArgTypes {
  const merged: ArgTypes = {}
  for (const part of parts) {
    for (const [name, type] of Object.entries(part)) {
      const previous = merged[name]
      merged[name] = { ...previous, ...type, table: { ...previous?.table, ...type.table } }
    }
  }
  return merged
}

/** Props de texto que aceitam `ReactNode`: um campo simples, em vez do JSON com aspas. */
export function textProps(...names: string[]): ArgTypes {
  return Object.fromEntries(names.map((name) => [name, { control: 'text' }]))
}

/** Uma lista para escolher, em props cujo tipo também aceita outras formas, como um número ou um objeto. */
export function choices(name: string, ...options: string[]): ArgTypes {
  return { [name]: { control: 'select', options } }
}
