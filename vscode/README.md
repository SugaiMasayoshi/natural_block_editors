# natural_block for VS Code

Syntax highlighting for [natural_block](https://github.com/SugaiMasayoshi/natural_block)
files (`.nblk`), a markup language that leaves ordinary prose alone.

The extension runs natural_block's own parser, so only what it reads as
markup is coloured, and you can see at a glance which symbols take effect
and which are plain text:

- layout: the alignment markers `<` `=` `>`, the `^` of a row, a `~` alone
  on its line that opens and closes a table, and a line of `|` alone, a
  spacer,
- decoration clusters such as `:!`, `:*` and `::`, and the text they
  decorate, up to where the decoration ends,
- raw text between backticks, and customs, written `` @`...` `` and
  `` @``` ``,
- fences and escapes such as `\~` and `\:`, kept quiet.

Prose stays plain. `C++`, `100%`, `a > b`, `10~20` and `2^10` in the middle
of a line get no colour, because natural_block reads them as text.

The colours are semantic tokens, mapped to TextMate scopes so every theme
colours them. Each kind has its own token type, such as `nblk-align` or
`nblk-cluster`, for `editor.semanticTokenColorCustomizations`.
