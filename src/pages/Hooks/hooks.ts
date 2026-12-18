/** Os hooks documentados, em ordem alfabética. A rota de cada um é /hooks/<name>. */
export const hooks = [
  { name: 'useClickOutside', summary: 'Calls a function when the user clicks outside an element.' },
  { name: 'useConfirm', summary: 'Asks the user to confirm an action, and waits for the answer.' },
  { name: 'useFocusTrap', summary: 'Traps focus inside an element, and gives it back afterwards.' },
  { name: 'useMediaQuery', summary: 'Tells whether a media query matches, and follows it as the window changes.' },
  { name: 'useOnEscapePress', summary: 'Calls a function when the user presses Esc.' },
  { name: 'useResizeObserver', summary: 'Reacts to the size of an element as it changes.' },
  { name: 'useSafeTimeout', summary: 'A timeout that is cleared when the component leaves the screen.' },
  { name: 'useTheme', summary: 'Reads the current mode, light or dark, and follows it.' },
  { name: 'useToast', summary: 'Shows, updates and closes toasts from anywhere under the provider.' },
] as const

export type HookName = (typeof hooks)[number]['name']
