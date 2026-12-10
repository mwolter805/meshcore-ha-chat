// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The build does not rewrite CSS, so styles must work on the browsers in
// package.json's browserslist (Chrome 64, Safari 12, Firefox 67). The `inset`
// shorthand needs Chrome 87 and Safari 14.1, so an older browser drops it and a
// fixed overlay loses its edges. Use top/right/bottom/left instead.
function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? sources(path) : path.endsWith('.ts') ? [path] : [];
  });
}

describe('CSS stays inside the browser floor', () => {
  it('uses no inset shorthand property', () => {
    const offenders = sources(join(__dirname, '../src')).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .map((line, i) => ({ line, at: `${file}:${i + 1}` }))
        .filter(({ line }) => /(^|[\s;{])inset(-block|-inline)?(-start|-end)?\s*:/.test(line))
        .map(({ at }) => at),
    );
    expect(offenders).toEqual([]);
  });
});
