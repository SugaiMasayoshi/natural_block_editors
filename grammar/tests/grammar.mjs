// The grammar, loaded into the same engine VS Code uses.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import textmate from 'vscode-textmate';
import oniguruma from 'vscode-oniguruma';

const require = createRequire(import.meta.url);

await oniguruma.loadWASM(
  readFileSync(require.resolve('vscode-oniguruma/release/onig.wasm')).buffer,
);

const registry = new textmate.Registry({
  onigLib: Promise.resolve({
    createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
    createOnigString: (text) => new oniguruma.OnigString(text),
  }),
  loadGrammar: async () => {
    const path = new URL('../nblk.tmLanguage.json', import.meta.url);
    return textmate.parseRawGrammar(readFileSync(path, 'utf8'), path.pathname);
  },
});

export const grammar = await registry.loadGrammar('text.nblk');

/// Every token of [source], line by line, with its offset in the whole source
/// and the scopes it ends up in.
export function tokensOf(source) {
  const tokens = [];
  let state = textmate.INITIAL;
  let offset = 0;
  for (const line of source.split('\n')) {
    const result = grammar.tokenizeLine(line, state);
    state = result.ruleStack;
    for (const token of result.tokens) {
      tokens.push({
        start: offset + token.startIndex,
        end: offset + token.endIndex,
        text: line.substring(token.startIndex, token.endIndex),
        scopes: token.scopes,
      });
    }
    offset += line.length + 1;
  }
  return tokens;
}
