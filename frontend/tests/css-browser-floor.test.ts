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
});
