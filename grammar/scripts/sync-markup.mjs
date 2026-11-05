// Copies natural_block's markup table, the parser's answer the grammar is
// checked against. Run it after the syntax changes, with natural_block
// checked out beside this repository.
import { copyFileSync } from 'node:fs';

copyFileSync('../../natural_block/test/grid/markup.txt', 'tests/markup.txt');
console.log('copied tests/markup.txt from natural_block');
