// The colours the grammar gives each sample in samples.json, written the way
// VS Code would apply them: every line, then each token that is not plain
// text with the scope it ends up in.
import { readFileSync } from 'node:fs';

import { tokensOf } from './grammar.mjs';

const here = new URL('.', import.meta.url);

function shape(sample) {
  const out = [`---- ${JSON.stringify(sample)}`];
  const tokens = tokensOf(sample);
  let offset = 0;
  for (const line of sample.split('\n')) {
    const end = offset + line.length;
    const coloured = tokens
      .filter((t) => t.start >= offset && t.start < Math.max(end, offset + 1))
      .filter((t) => t.text !== '')
      .map((t) => ({ text: t.text, scope: t.scopes[t.scopes.length - 1] }))
      .filter(({ scope }) => scope !== 'text.nblk')
      .map(({ text, scope }) => `${JSON.stringify(text)}=${scope}`);
    out.push(`  ${JSON.stringify(line)}${coloured.map((c) => `  ${c}`).join('')}`);
    offset = end + 1;
  }
  return out.join('\n');
}

const samples = JSON.parse(readFileSync(new URL('samples.json', here), 'utf8'));
export const shapes = samples.map(shape).join('\n') + '\n';
export const expectedPath = new URL('shapes.txt', here);
