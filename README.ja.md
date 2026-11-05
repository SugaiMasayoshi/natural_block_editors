# natural_block_editors

[English](README.md)

[natural_block](https://github.com/SugaiMasayoshi/natural_block) の `.nblk` ファイルを、
エディタで書きやすくするためのものです。

- `grammar/`: TextMate の文法です。どのエディタでも同じものを使います。
- `vscode/`: VS Code の拡張です。Open VSX にも出すので、Cursor や VSCodium でも使えます。

## VS Code の拡張を試す

`vscode/` のフォルダを VS Code で開き、F5 を押します。文法が拡張の中に写され、拡張を
入れたウィンドウが開きます。

## 文法のテスト

```
cd grammar
npm install
npm test
```

VS Code が色付けに使っている TextMate のエンジン、vscode-textmate で文法を動かして
確かめます。テストは2つあります。

- **パーサとの一致**: 記号の色が付いた文字が、パーサが記号として読む文字と一致するかを
  確かめます。入力は natural_block のグリッドと同じで、記号の文字の組を、それぞれの文脈に
  書いたものです。パーサの答えは `grammar/tests/markup.txt` で、natural_block の
  `test/grid/markup.txt` を写したものです。
- **見た目の固定**: `grammar/tests/samples.json` の例の色付けを、
  `grammar/tests/shapes.txt` に残した結果と比べます。

文法を変えて色付けが変わるのが意図どおりなら、差分を読んでから `npm run update` で
`shapes.txt` を作り直します。

記法を変えたときは、natural_block の側で `dart run tool/update_grid.dart` を実行して
表を作り直し、それをこちらに写します。natural_block のリポジトリが、このリポジトリと
同じフォルダに並んでいる必要があります。

```
cd grammar
npm run sync-markup
```
