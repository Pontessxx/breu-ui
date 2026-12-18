# Hooks section (design)

**Intent.** Show what Breu offers besides components: React hooks people can use when a component does not fit. Modeled on Primer's "React hooks" (overview list + one page per hook), with Breu's own visuals, English copy, DS tokens only.

**Approaches considered** (the user picked option 2).
1. Document only the hooks that already exist and are stable. Small and honest, but thin.
2. **Chosen:** those, plus new generic hooks extracted from what components already do.
3. Everything Primer covers (adds `useFocusZone`, `useSlots`). Biggest and riskiest.

**Scope.** Nine hooks, alphabetical:
- Existing: `useClickOutside`, `useConfirm`, `useMediaQuery`, `useToast`.
- `useTheme`: was only a snippet in the Theming page; becomes a real hook in `src/theme/useTheme.ts`.
- New, in `src/hooks/`: `useFocusTrap`, `useOnEscapePress`, `useResizeObserver`, `useSafeTimeout`.
- Not documented on purpose: `useOverlayBehavior`, `useAnchoredPosition`, `useSlidingThumb`, the FormControl/FieldGroup contexts (internal, coupled to components).

**Calls I made.**
- New hooks are standalone; `useOverlayBehavior` is not refactored to use them (it has its own layer stack, and the risk is not worth it now). `useFocusTrap` reuses `getTabbables` from it.
- `useClickOutside` keeps its signature; its callback goes through `useEffectEvent`, so an inline function no longer re-subscribes the listener.
- Argument order: the ref comes first (`useResizeObserver(ref, onResize)`), as in `useClickOutside`.
- Pages: `/hooks` (list) and `/hooks/<hookName>`. Each page has Examples (live demo + code), API (tables), optional Accessibility, Related. A shared `HookPage` template keeps them uniform; the hook list lives in one data file used by the overview, the sidebar and the related links.
- Navigation: a "Hooks" sidebar section and a "Hooks" tab in the header.

**Non-goals.** No `useFocusZone`/`useSlots`; no hooks for charts; no change to component behavior.

**Verification plan.** `tsc`, lint, browser check of every demo (needs the dev server, which the user must allow or start), crawl of the new routes. Screen readers are not tested.
