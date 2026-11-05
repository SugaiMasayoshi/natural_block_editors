// Checks the grammar against the parser. markup.txt holds the parser's answer
// in the shape of natural_block's grid: for each context, which characters of
// each pair's source are markup. This test reads the tokens and contexts from
// that file, writes the same text from the grammar's colours, and compares.
// When the syntax changes, regenerate markup.txt with the Dart script in
// oracle/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { tokensOf } from './grammar.mjs';

const markupScopes = [
  'keyword.control.',
  'keyword.other.decoration.',
  'constant.character.escape.',
  'punctuation.definition.raw.',
];

/// `m` where the grammar colours markup, `.` for text, `_` for a line break.
function maskOf(source) {
  const marked = new Set();
  for (const token of tokensOf(source)) {
    const scope = token.scopes[token.scopes.length - 1];
    if (!markupScopes.some((prefix) => scope.startsWith(prefix))) continue;
    for (let i = token.start; i < token.end; i++) marked.add(i);
  }
  return [...source]
    .map((char, i) => (char === '\n' ? '_' : marked.has(i) ? 'm' : '.'))
    .join('');
}

const expected = readFileSync(new URL('markup.txt', import.meta.url), 'utf8')
  .replaceAll('\r\n', '\n');

/// The same text as markup.txt, written from the grammar.
function written() {
  const lines = expected.split('\n');
  const names = lines[0].replace('# tokens: ', '').split(' ');
  const chars = Object.fromEntries(
    names.map((name) => [name, name === 'N' ? '\n' : name]),
  );
  const out = [lines[0]];
  for (const line of lines) {
    const context = line.match(/^# context: (\S+) (.*)$/);
    if (!context) continue;
    const prefix = JSON.parse(context[2]);
    out.push(line);
    const groups = new Map();
    for (const x of names) {
      for (const y of [...names, 'E']) {
        const source = prefix + chars[x] + (y === 'E' ? '' : chars[y]);
        const mask = maskOf(source);
        if (!groups.has(mask)) groups.set(mask, []);
        groups.get(mask).push(x + y);
      }
    }
    for (const [mask, pairs] of groups) {
      out.push(mask, `    ${pairs.join('  ')}`);
    }
  }
  return out.join('\n') + '\n';
}

test('the grammar colours what the parser reads as markup', () => {
  assert.equal(
    written(),
    expected,
    'a pair is coloured differently than the parser reads it. If the syntax ' +
      'changed, regenerate markup.txt with the Dart script in oracle/; ' +
      'otherwise fix the grammar.',
  );
});
