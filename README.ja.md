# natural_block_editors

[English](README.md)

[natural_block](https://github.com/SugaiMasayoshi/natural_block) の `.nblk` ファイルを、
エディタで書きやすくするためのものです。

- `grammar/`: TextMate の文法。どのエディタでも同じものを使います。
- `vscode/`: VS Code(と Open VSX)向けの拡張。

## VS Code の拡張を試す

拡張のフォルダを VS Code で開き、F5 を押します。文法が拡張の中に写され、拡張を入れた
ウィンドウが開きます。

## 文法のテスト

```
cd grammar
npm install
npm test
```

文法を、VS Code と同じエンジンで色付けして確かめます。テストは2つあります。

- **パーサとの一致**: natural_block のグリッドと同じ入力(記号の文字の組を、それぞれの
  文脈に書いたもの)で、記号の色が付いた文字が、パーサが記号として読む文字と一致するかを
  確かめます。パーサの答えは `grammar/tests/markup.json` に入っています。
- **見た目の固定**: `grammar/tests/samples.json` の例の色付けを、
  `grammar/tests/shapes.txt` に残した結果と比べます。

文法を変えて色付けが変わるのが意図どおりなら、差分を読んでから `npm run update` で
`shapes.txt` を作り直します。

記法を変えたときは、パーサの答えを作り直します。Dart と natural_block が要ります。

```
cd grammar/tests/oracle
dart pub get
dart run bin/markup.dart
```

pub.dev にまだない版の natural_block を使うときは、`pubspec_overrides.yaml` で手元の
natural_block を指します。
