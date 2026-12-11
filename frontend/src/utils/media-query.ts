/**
 * Watch a CSS media query and report its current and future match state.
 *
 * Safari before 14 gives `MediaQueryList` no `addEventListener`; it has only
 * the older `addListener` / `removeListener` pair. Calling
 * `addEventListener` there throws a TypeError, so pick whichever the browser
 * offers. Returns the current match state and a function that stops watching.
 */
export function watchMediaQuery(
  query: string,
  onChange: (matches: boolean) => void,
): { matches: boolean; stop: () => void } {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { matches: false, stop: () => {} };
  }
  const mql = window.matchMedia(query);
  const handler = (e: MediaQueryListEvent) => onChange(e.matches);
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', handler);
    return { matches: mql.matches, stop: () => mql.removeEventListener('change', handler) };
  }
  // Older Safari: the deprecated listener pair.
  const legacy = mql as unknown as {
    addListener?: (h: (e: MediaQueryListEvent) => void) => void;
    removeListener?: (h: (e: MediaQueryListEvent) => void) => void;
  };
  legacy.addListener?.(handler);
  return { matches: mql.matches, stop: () => legacy.removeListener?.(handler) };
}
