/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest';

// The build does not rewrite CSS, so styles must work on the browsers in
// package.json's browserslist (Chrome 64, Safari 12, Firefox 67). The `inset`
// shorthand needs Chrome 87 and Safari 14.1, so an older browser drops it and a
// fixed overlay loses its edges. Use top/right/bottom/left instead.
const sources = import.meta.glob('../src/**/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('CSS stays inside the browser floor', () => {
  it('reads the panel source files', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(20);
  });

  it('uses no inset shorthand property', () => {
    const offenders = Object.entries(sources).flatMap(([file, text]) =>
      text
        .split('\n')
        .map((line, i) => ({ line, at: `${file}:${i + 1}` }))
        .filter(({ line }) => /(^|[\s;{])inset(-block|-inline)?(-start|-end)?\s*:/.test(line))
        .map(({ at }) => at),
    );
    expect(offenders).toEqual([]);
  });

  // Flex `gap` needs Chrome 84 and Safari 14.1; older browsers drop it and
  // items touch. Space flex items with margins instead. A grid may use the
  // older `grid-gap` / `grid-row-gap` / `grid-column-gap` names, which every
  // floor browser reads for a grid (plain `gap` on a grid needs Chrome 66).
  // Note: newer browsers also apply `grid-gap` to a flex container, so a
  // grid name is accepted only inside a rule or style that sets a grid.
  it('uses no flex gap, and only the grid-gap names on a grid', () => {
    const offenders: string[] = [];
    for (const [file, text] of Object.entries(sources)) {
      const re = /(^|[^-\w])((?:grid-)?(?:row-|column-)?gap)\s*:/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        const at = m.index + m[1].length;
        const line = text.slice(0, at).split('\n').length;
        const name = m[2];
        // The declaration block around it: a CSS rule body or a style="…" value.
        const before = text.slice(0, at);
        const start = Math.max(before.lastIndexOf('{'), before.lastIndexOf('style="'));
        const endBrace = text.indexOf('}', at);
        const endQuote = text.indexOf('"', at);
        const ends = [endBrace, endQuote].filter((n) => n >= 0);
        const block = text.slice(start, ends.length ? Math.min(...ends) : text.length);
        const isGrid = /display\s*:\s*(inline-)?grid\b/.test(block);
        if (!name.startsWith('grid-') || !isGrid) offenders.push(`${file}:${line} ${name}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
