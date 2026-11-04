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

`grammar/tests/samples.json` の例を、VS Code と同じエンジンで色付けし、
`grammar/tests/shapes.txt` に残した結果と比べます。

```
cd grammar
npm install
npm test
```

文法を変えて色付けが変わるのが意図どおりなら、差分を読んでから `npm run update` で
`shapes.txt` を作り直します。
