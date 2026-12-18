/** Os hooks documentados, em ordem alfabética. A rota de cada um é /hooks/<name>. */
export const hooks = [
  { name: 'useClickOutside', summary: 'Calls a function when the user clicks outside an element.' },
  { name: 'useConfirm', summary: 'Asks the user to confirm an action, and waits for the answer.' },
  { name: 'useCopyToClipboard', summary: 'Copies text, and tells whether it worked.' },
  { name: 'useDebouncedValue', summary: 'Follows a value only after it stops changing for a moment.' },
  { name: 'useDisclosure', summary: 'The state of an area that opens and closes, with its accessibility props.' },
  { name: 'useFocusTrap', summary: 'Traps focus inside an element, and gives it back afterwards.' },
  { name: 'useFocusZone', summary: 'Moves focus between the items of a group with the arrow keys, as one stop of Tab.' },
  { name: 'useInterval', summary: 'Runs a function every few milliseconds, and can be paused.' },
  { name: 'useInView', summary: 'Tells whether an element is visible on screen, and follows it as the page scrolls.' },
  { name: 'useKeyboardShortcut', summary: 'Calls a function when a key combination is pressed, like Cmd + /.' },
  { name: 'useLocalStorage', summary: 'State that stays after the page is reloaded.' },
  { name: 'useMediaQuery', summary: 'Tells whether a media query matches, and follows it as the window changes.' },
  { name: 'useOnEscapePress', summary: 'Calls a function when the user presses Esc.' },
  { name: 'useOnlineStatus', summary: 'Tells whether the browser has a network connection, and follows it.' },
  { name: 'usePagination', summary: 'The state and the maths of a paginated list: current page, numbers to show and the slice.' },
  { name: 'usePrevious', summary: 'The value something had before its last change.' },
  { name: 'useReducedMotion', summary: 'Tells whether the person asked the system for less motion.' },
  { name: 'useResizeObserver', summary: 'Reacts to the size of an element as it changes.' },
  { name: 'useSafeTimeout', summary: 'A timeout that is cleared when the component leaves the screen.' },
  { name: 'useSelection', summary: 'The selection of a list, with select all, a mixed state and Shift + click ranges.' },
  { name: 'useTheme', summary: 'Reads the current mode, light or dark, and follows it.' },
  { name: 'useToast', summary: 'Shows, updates and closes toasts from anywhere under the provider.' },
] as const

export type HookName = (typeof hooks)[number]['name']
