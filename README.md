# natural_block_editors

[日本語](README.ja.md)

Editor support for [natural_block](https://github.com/SugaiMasayoshi/natural_block)
files (`.nblk`).

- `parser/`: a Dart package that compiles natural_block's parser to
  JavaScript for the extension.
- `vscode/`: the VS Code extension. It is also published to Open VSX, so it
  works in Cursor and VSCodium too.

The colours come from the marks the parser itself returns
(`DocumentNode.marks`). There is no grammar imitating the syntax, so the
colours always agree with how the parser reads a file.

## Try the VS Code extension

You need the Dart SDK. Open the `vscode/` folder in VS Code and press F5.
The parser is compiled to `vscode/out/parser.js` and a window with the
extension loaded opens.

natural_block has to be checked out beside this repository.
`parser/pubspec_overrides.yaml` points at that checkout, so changes not yet
published take effect at once:

```yaml
dependency_overrides:
  natural_block:
    path: ../../natural_block
```

## Tests

```
cd parser
dart test
```

They check how marks become lines and columns, and that the token types the
extension declares match the parser's kinds of marks.
