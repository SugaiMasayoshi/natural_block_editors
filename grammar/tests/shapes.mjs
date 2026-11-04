// The colours the grammar gives each sample in samples.json, written the way
// VS Code would apply them: every line, then each token that is not plain
// text with the scope it ends up in.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import textmate from 'vscode-textmate';
import oniguruma from 'vscode-oniguruma';

const here = new URL('.', import.meta.url);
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
    const path = new URL('../nblk.tmLanguage.json', here);
    return textmate.parseRawGrammar(readFileSync(path, 'utf8'), path.pathname);
  },
});
const grammar = await registry.loadGrammar('text.nblk');

function shape(sample) {
  const out = [`---- ${JSON.stringify(sample)}`];
  let state = textmate.INITIAL;
  for (const line of sample.split('\n')) {
    const { tokens, ruleStack } = grammar.tokenizeLine(line, state);
    state = ruleStack;
    const coloured = tokens
      .map((token) => ({
        text: line.substring(token.startIndex, token.endIndex),
        scope: token.scopes[token.scopes.length - 1],
      }))
      .filter(({ scope }) => scope !== 'text.nblk')
      .map(({ text, scope }) => `${JSON.stringify(text)}=${scope}`);
    out.push(`  ${JSON.stringify(line)}${coloured.map((c) => `  ${c}`).join('')}`);
  }
  return out.join('\n');
}

const samples = JSON.parse(readFileSync(new URL('samples.json', here), 'utf8'));
export const shapes = samples.map(shape).join('\n') + '\n';
export const expectedPath = new URL('shapes.txt', here);
