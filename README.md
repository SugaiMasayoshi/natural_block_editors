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

```
cd grammar
npm install
npm test
```

The grammar is checked with the same engine VS Code uses, in two tests:

- **Agreement with the parser**: on the same sources as natural_block's grid
  (each pair of markup characters, written in each context), the characters
  coloured as markup must be the ones the parser reads as markup. The
  parser's answer is in `grammar/tests/markup.json`.
- **Pinned colours**: the samples in `grammar/tests/samples.json` are
  compared with the colours kept in `grammar/tests/shapes.txt`.

If a change to the grammar changes the colours on purpose, read the diff,
then regenerate `shapes.txt` with `npm run update`.

When the syntax changes, regenerate the parser's answer. This needs Dart and
natural_block:

```
cd grammar/tests/oracle
dart pub get
dart run bin/markup.dart
```

To use a natural_block that is not on pub.dev yet, point to a local copy
with `pubspec_overrides.yaml`.
