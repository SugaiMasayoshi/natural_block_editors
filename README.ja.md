# natural_block_editors

[English](README.md)

[natural_block](https://github.com/SugaiMasayoshi/natural_block) の `.nblk` ファイルを、
エディタで書きやすくするためのものです。

- `parser/`: natural_block のパーサを JavaScript にして、拡張に渡す Dart のパッケージです。
- `vscode/`: VS Code の拡張です。Open VSX にも出すので、Cursor や VSCodium でも使えます。

色付けは、パーサそのものが返す記号の印（`DocumentNode.marks`）から作ります。記法を
真似した文法を持たないので、色付けはいつもパーサの読み方と一致します。

## VS Code の拡張を試す

Dart SDK が要ります。`vscode/` のフォルダを VS Code で開き、F5 を押します。パーサが
`vscode/out/parser.js` にコンパイルされ、拡張を入れたウィンドウが開きます。

natural_block のリポジトリが、このリポジトリと同じフォルダに並んでいる必要が
あります。公開前の natural_block を使うため、`parser/pubspec_overrides.yaml` で
そちらを指します。

```yaml
dependency_overrides:
  natural_block:
    path: ../../natural_block
```

## テスト

```
cd parser
dart test
```

印を行と列に直す処理と、拡張が宣言する色の種類が、パーサの印の種類とそろっているかを
確かめます。
