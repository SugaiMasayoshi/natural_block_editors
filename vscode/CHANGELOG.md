## Unreleased

- Follows natural_block 0.5.0: a code block takes three or more backticks at
  the start of a line or a cell, and code inside a line ends with the line;
  a table opens and closes at a `~` alone on its line, so `~/.bashrc` stays
  text; a spacer is a line of `|` alone, with no spaces after it and no
  `|^`. A decoration before a fence, as in ```` :+``` ````, is coloured too.
- Highlights a line of `|` alone, the spacer natural_block reads, and its
  escape `\|`.

## 0.1.0

- Initial release: syntax highlighting for `.nblk` files.
