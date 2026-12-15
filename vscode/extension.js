import * as vscode from 'vscode';
import './out/parser.js';

const types = globalThis.naturalBlockTokenTypes;
const legend = new vscode.SemanticTokensLegend(types);

const provider = {
  provideDocumentSemanticTokens(document) {
    const marks = globalThis.naturalBlockMarks(document.getText());
    const builder = new vscode.SemanticTokensBuilder(legend);
    for (const { line, column, length, type, decorated } of marks) {
      if (type === 'nblk-text' && !decorated) continue;
      builder.push(line, column, length, types.indexOf(type));
    }
    return builder.build();
  },
};

export function activate(context) {
  context.subscriptions.push(
    vscode.languages.registerDocumentSemanticTokensProvider(
      { language: 'nblk' },
      provider,
      legend,
    ),
  );
}
