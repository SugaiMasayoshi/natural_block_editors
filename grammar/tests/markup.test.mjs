// Checks the grammar against the parser: across natural_block's grid, the
// characters coloured as markup are exactly those the parser reads as markup.
// markup.json holds the parser's answer; regenerate it with the Dart script
// in oracle/ when the syntax changes.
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

/// The offsets the grammar colours as markup, line breaks aside.
function colouredMarkup(source) {
  const offsets = new Set();
  for (const token of tokensOf(source)) {
    const scope = token.scopes[token.scopes.length - 1];
    if (!markupScopes.some((prefix) => scope.startsWith(prefix))) continue;
    for (let i = token.start; i < token.end; i++) offsets.add(i);
  }
  return [...offsets].sort((a, b) => a - b);
}

const cases = JSON.parse(
  readFileSync(new URL('markup.json', import.meta.url), 'utf8'),
);

/// The parser's answer with the first backslash of a `\\` marked as well.
/// Trying that one leaves the same tree, a backslash either way, so only the
/// second is found; the grammar colours the pair as one escape.
function withEscapedBackslashes(source, markup) {
  const marked = new Set(markup);
  for (const i of markup) {
    if (source[i] === '\\' && source[i - 1] === '\\') marked.add(i - 1);
  }
  return [...marked].sort((a, b) => a - b);
}

test(`the grammar colours what the parser reads as markup (${cases.length} sources)`, () => {
  const wrong = cases
    .map(({ context, source, markup }) => ({
      context,
      source,
      parser: withEscapedBackslashes(source, markup),
      grammar: colouredMarkup(source),
    }))
    .filter(({ parser, grammar }) => parser.join() !== grammar.join());

  assert.deepEqual(
    wrong.map(({ context, source, parser, grammar }) =>
      `${context}: ${JSON.stringify(source)} parser ${JSON.stringify(parser)} grammar ${JSON.stringify(grammar)}`,
    ),
    [],
  );
});
