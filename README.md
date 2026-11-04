# natural_block_editors

[日本語](README.ja.md)

Editor support for [natural_block](https://github.com/SugaiMasayoshi/natural_block)
files (`.nblk`).

- `grammar/`: the TextMate grammar, the same for every editor.
- `vscode/`: the extension for VS Code (and Open VSX).

## Try the VS Code extension

Open the extension's folder in VS Code and press F5. The grammar is copied
into the extension and a window with the extension loaded opens.

## Grammar tests

The samples in `grammar/tests/samples.json` are coloured with the same engine
VS Code uses, and compared with the result kept in `grammar/tests/shapes.txt`.

```
cd grammar
npm install
npm test
```

If a change to the grammar changes the colours on purpose, read the diff,
then regenerate `shapes.txt` with `npm run update`.
