import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { expectedPath, shapes } from './shapes.mjs';

test('every sample is coloured as shapes.txt records', () => {
  // A checkout can hand the file back with CRLF, which says nothing about
  // any colour.
  const expected = readFileSync(expectedPath, 'utf8').replaceAll('\r\n', '\n');
  assert.equal(
    shapes,
    expected,
    'a sample is coloured differently than it used to. If intended, read the ' +
      'diff, then regenerate with: npm run update',
  );
});
